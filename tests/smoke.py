"""Public portfolio smoke tests: run with Python 3 and Playwright Chromium."""
import os
import threading
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(ROOT)))
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}"
checks = 0

def check(condition, description):
    global checks
    assert condition, description
    checks += 1

try:
    with sync_playwright() as p:
        options = {"headless": True}
        if os.environ.get("CHROMIUM_PATH"):
            options["executable_path"] = os.environ["CHROMIUM_PATH"]
        b = p.chromium.launch(**options)
        for width in [320, 390, 768, 1280]:
            page = b.new_page(viewport={"width":width,"height":900})
            errors=[]
            page.on("pageerror", lambda e: errors.append(str(e)))
            for path in ["index.html","showcase.html","lab.html"]:
                response = page.goto(f"{base}/{path}")
                check(response.status == 200,f"{width} {path} loads")
                check(page.locator("h1").count()==1, f"{width} {path} one primary heading")
                check(page.evaluate("document.documentElement.scrollWidth <= innerWidth"),f"{width} {path} no horizontal overflow")
            check(page.locator("#choices button").count()==3,f"{width} first question choices")
            check(page.locator("#next").is_disabled(), f"{width} next blocked before answer")
            page.locator("#choices button").nth(0).click()
            check(page.locator("#feedback").inner_text().startswith("Not quite"),f"{width} wrong-answer feedback")
            check(page.locator("#points").inner_text()=="0 correct",f"{width} no credit for wrong choice")
            check(page.locator("#choices button:disabled").count()==3,f"{width} prevents double answer")
            page.reload()
            check(page.locator("#feedback").is_visible(), f"{width} answer restores")
            page.locator("#next").click()
            check(page.locator("#position").inner_text()=="Challenge 2 of 10",f"{width} advance works")
            page.locator("#reset").click()
            check(page.locator("#progress").get_attribute("value")=="0", f"{width} reset clears progress")
            for i,correct in enumerate([1,0,2,1,0,2,1,0,2,1]):
                page.locator("#choices button").nth(correct).click()
                check(page.locator("#feedback").inner_text().startswith("Correct"), f"{width} challenge {i+1} answer and explanation")
                check(page.locator("#progress").get_attribute("value")==str(i+1),f"{width} challenge {i+1} progress")
                page.locator("#next").click()
            check(page.locator("#score").inner_text()=="10 / 10",f"{width} correct score")
            check(page.locator("#breakdown li").count()==10,f"{width} summary lists all scenarios")
            page.reload()
            check(page.locator("#score").inner_text()=="10 / 10",f"{width} completion persists")
            page.locator("#again").click()
            check(page.locator("#position").inner_text()=="Challenge 1 of 10",f"{width} replay")
            check(not errors, f"{width} no JavaScript exceptions: {errors}")
            page.close()
        page=b.new_page(viewport={"width":1280,"height":900})
        page.goto(base+"/index.html")
        page.get_by_role("link",name="Explore six case studies").click()
        check(page.url.endswith("showcase.html"),"main site navigation to showcase")
        check(page.locator("section.case").count()==6,"six case studies")
        page.get_by_role("link",name="Try the AI verification lab",exact=True).click()
        check(page.url.endswith("lab.html"),"case study links to functional lab")
        page.evaluate("localStorage.setItem('hero-verification-lab-v1','{broken')")
        page.reload()
        check(page.locator("#position").inner_text()=="Challenge 1 of 10","corrupted storage handled")
        page.close()
        b.close()
    print(f"PASS: {checks} browser checks")
finally:
    server.shutdown()
