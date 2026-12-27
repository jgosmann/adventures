# My "adventures" blog

## Run unit tests

With Node.js 20 or newer and dependencies installed:

```bash
pnpm test
```

## Run Storybook

```bash
pnpm storybook
```

## Held-back dependency updates

- `React < 19` because Nivo is not compatible yet
  - https://github.com/plouc/nivo
- `flexsearch < 0.7` due to broken import/export up to at least 0.7.2.

## Run E2E tests

The tests require the blog's git-annex image assets, Docker Compose, and an
`access-tokens.json` file. For local testing without Mapbox geocoding, create
the file with `{"mapbox": ""}` if it does not already exist. Playwright starts
Astro on port 8000; ports 6001 and 3143 are used by the subscription services.

```bash
pnpm install
pnpm exec playwright install --with-deps chromium
docker compose up --wait
pnpm e2e-test
```
