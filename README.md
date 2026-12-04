# AI Agent OS

Start on a laptop (needs Node 22 and pnpm, no Docker):

    pnpm start:local

Then open http://localhost:3000. All people in the database are made up.

Check everything:

    pnpm gates

The browser checks need Chromium once: `pnpm exec playwright install chromium`.

## What works today

- Front page, sign in page and Hub shell, dark and light
- Local database with the full table list and row level security
- The 8 gates, run before every commit
- Contrast checks on every screen in both themes

The secret scan uses secretlint (MIT) instead of gitleaks, so it installs with pnpm.

## What is a stand in

- Sign in does nothing yet. The Hub is open and holds no data.
- No AI engine is connected.
- Nothing has been deployed. The speed test on Cloudflare has not run.
