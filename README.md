# QA Task Desk

Synthetic sample web app used only to test the CarrierOS App Launcher on staging
(GitHub import, manifest onboarding and automatic test-plan generation).
It contains no customer data and no secrets.

* `index.html` – the whole app (vanilla JS, tasks kept in `localStorage`)
* `carrier-app.json` – App Launcher manifest (`surface: web`)
* `.carrier/workflows.json` – declared browser checks
* `tests/` – Playwright checks

Hosted with GitHub Pages at https://prajakta-centera.github.io/carrier-qa-task-desk/
