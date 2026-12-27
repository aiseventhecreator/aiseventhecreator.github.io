# Engineering evidence review

This companion to the existing walkthrough is a reproducibility guide, not a new demo or certification.

## Review protocol

1. Record the commit SHA of each repository before running its tests.
2. Run the relevant test command from the repository root. Record exit status and actual output; do not combine assertion counts with test-case counts.
3. Review a fictional-data workflow in a real browser. Record browser version and viewport separately from logic checks.
4. Record failures and untested environments. Never infer production readiness from a simulation.

## Portfolio source inspected

- [README](README.md): scope, historical results and limitations.
- [Lab logic tests](tests/lab.test.cjs): simulated DOM, scoring, replay, invalid and blocked storage. Run `node tests/lab.test.cjs`.
- [Walkthrough regression tests](tests/walkthrough.test.cjs): four local pages, six demo/source/test references, reviewer paths, visibility and limitations. Run `node --test tests/walkthrough.test.cjs`.
- [Browser smoke tests](tests/smoke.py): real Chromium at 320, 390, 768 and 1280 pixels; currently exercises home, showcase and lab, not the full walkthrough. Follow the README setup instructions before running `python tests/smoke.py`.

Historical results in README are not fresh test executions for this change. Source inspection alone does not establish a passing run. The walkthrough regression suite checks link strings and local targets, not remote availability.

## Other public demonstrations

Use the [existing walkthrough](walkthrough.html) to locate each standalone repository and its test source. Record each repository's own revision and results separately. Public demonstrations use fictional data and do not establish customer adoption, production integrations, security certification or actual device recovery.

## Review record template

| Revision | Command or manual workflow | Environment | Result | Limitation |
|---|---|---|---|---|
| Commit SHA | Exact command | Runtime/browser version | Actual exit status or observation | Untested scope |

AI-assisted development is disclosed in the portfolio. Human review and reproducible evidence remain necessary. Keep credentials, private customer records and operational device details out of public evidence.
