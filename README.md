# Ryan Alexander Cole | Applied AI, business automation and community innovation

A public portfolio of real problems I'm exploring through technology, with evidence, limitations and practical next steps. My background is in technology sales, customer experience and business development. I use AI-assisted development to turn problem definitions into reviewable prototypes.

**[Start here: portfolio walkthrough](https://aiseventhecreator.github.io/walkthrough.html)** · **[Portfolio website](https://aiseventhecreator.github.io/)** · **[Six case studies](https://aiseventhecreator.github.io/showcase.html)** · **[Try the AI Verification Lab](https://aiseventhecreator.github.io/lab.html)** · **[LinkedIn](https://www.linkedin.com/in/ryan-cole-b6b560177/)**

## Problems I work on

| Project | Problem | Portfolio status |
|---|---|---|
| Project HERO | AI access is not the same as AI fluency | Early-stage initiative; working original practice lab in this repository |
| Concierge One | Fragmented intake and estimating workflows | [Live fictional-data demo](https://aiseventhecreator.github.io/concierge-one-demo/) · [Source](https://github.com/aiseventhecreator/concierge-one-demo); 14 passing engine tests |
| EX1 Revenue Intelligence Lab | Prospecting without evidence and prioritization | [Live fictional-data demo](https://aiseventhecreator.github.io/ex1-revenue-intelligence-lab/) · [Source](https://github.com/aiseventhecreator/ex1-revenue-intelligence-lab); 14 passing engine tests |
| EX1 Command Center | Fragmented tasks, approvals and progress records | [Live demo](https://aiseventhecreator.github.io/ex1-command-center-demo/) · [Source](https://github.com/aiseventhecreator/ex1-command-center-demo); nine fictional missions, 29 passing engine tests |
| EX1 AIR Bridge | Work interrupted by device or resource limitations | [Live demo](https://aiseventhecreator.github.io/ex1-air-recovery-demo/) · [Public recovery simulation source](https://github.com/aiseventhecreator/ex1-air-recovery-demo); 21 passing engine tests, fictional device failover and journal validation |
| ConsciousBot | AI code proposals need review and validation | [Live demo](https://aiseventhecreator.github.io/consciousbot-review-lab/) · [Public review lab source](https://github.com/aiseventhecreator/consciousbot-review-lab); three fictional tasks and 26 passing engine tests |

## Try this repository

The portfolio is plain HTML, CSS and JavaScript. No authentication, AI API, server database, build system or external library is required. Serve the files locally:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/ and follow the link to the AI Verification Lab. The lab contains ten fictional learning scenarios with explanations, progressive scoring, browser-local progress and replay. No real learner data is collected, transmitted or required. The quiz is an educational prototype, not a professional certification.

## Validation

```sh
node --check lab.js
node tests/lab.test.cjs
```

The dependency-free logic checks use a simulated DOM and verify answer logic, duplicate-score prevention, progress, persistence, invalid storage, correct scoring and replay. The separate browser smoke-test script is provided for testing real Chromium environments:

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/smoke.py
```

Set `CHROMIUM_PATH` to use an existing Chromium binary. A live Chrome session on the deployed GitHub Pages site verified navigation, incorrect feedback, all ten correct answers, a 10/10 score, persistence after reload and replay reset. The automated multi-viewport browser smoke-test suite has not yet run successfully in the local development environment; no mobile or cross-browser certification is claimed.

## What is and isn't public

This repository is an intentionally public, data-free showcase. It excludes private source code, credentials, partner records, customer data and device-control mechanisms. Project flows are conceptual where labeled. Proposed capabilities and outcomes are not represented as deployed or achieved.

## How I build

1. Define the real problem and whose needs matter.
2. Identify a bounded, testable workflow.
3. Use AI-assisted development transparently.
4. Verify outputs and keep human approval for consequential actions.
5. Document limitations and improve based on feedback.

## About me

I'm interested in technology sales, applied AI, community technology, product development and learning through hands-on work. I'm open to employment, apprenticeships, cohorts, fellowships, mentorship and collaborative technology projects.

This portfolio and its learning demo were developed with AI assistance; the project descriptions are deliberately qualified, and the tests provide a reproducible starting point for review.

## Walkthrough regression checks

Run `node --test tests/walkthrough.test.cjs` from this repository to verify local navigation targets, all six demo/source/test references, reviewer paths, evidence boundaries and homepage visibility. On December 27, 2026, all six demo suites were rerun using the public main-branch source: 69 HERO simulated-DOM logic checks and 104 engine tests across the five standalone demos passed. These are distinct checks, not independent audits. A local multi-viewport Chrome run could not start because the browser executable was unavailable; mobile and cross-browser validation remains outstanding.
