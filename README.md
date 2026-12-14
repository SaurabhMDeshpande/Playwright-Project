# Playwright-Project
## Run tests with Docker (no Node/browsers needed)

Only requirement: [Docker Desktop](https://www.docker.com/products/docker-desktop/).

```bash
git clone <this-repo> && cd <repo>
docker compose run --rm --build tests
```

The HTML report is copied to `reports/playwright-report/index.html` after the run.

Run a subset by passing Playwright args:

```bash
docker compose run --rm tests --grep @API
docker compose run --rm tests --grep @Web
docker compose run --rm tests tests/firstTest.spec.js
```

Tests run headless in Docker (`CI=true`) and headed when run locally with `npx playwright test`.

> If you bump `@playwright/test`, update the image tag in `Dockerfile` to the same version.
