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
- Nothing has been deployed.

## Cloudflare check

`pnpm cf:local` runs the app in Cloudflare's runtime on your laptop. All three pages load there.

- Next.js is held at 16.4.6. With 16.5.0 every page failed in that runtime.
- The database does not run on Cloudflare yet. Hosted data will use Neon, from milestone 2.
- The 10 ms CPU limit is NOT tested. That needs a real preview deploy and your yes.
