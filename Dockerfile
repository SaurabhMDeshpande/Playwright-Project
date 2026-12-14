# Official Playwright image: Node.js + Chromium/Firefox/WebKit + all OS deps.
# Tag MUST match the @playwright/test version in package-lock.json.
FROM mcr.microsoft.com/playwright:v1.63.0-noble

WORKDIR /app

# Install deps first so this layer is cached unless package files change
COPY package.json package-lock.json ./
RUN npm ci

# Copy the rest of the project
COPY . .

# No display inside a container -> run headless (see playwright.config.js)
ENV CI=true

# Default: run the full suite. Override args, e.g. `--grep @API`
ENTRYPOINT ["sh", "/app/docker-entrypoint.sh"]
