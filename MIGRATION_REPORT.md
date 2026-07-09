# BAROBET Nuxt Migration Report

Generated: 2026-07-10
Target: `https://baro.bet`

## Status

The public page shell available to crawler access rendered as `Loading...`, which indicates a client-side rendered SPA or a page that requires JavaScript hydration before real content appears.

Because the current execution environment could not resolve `baro.bet` from the local container, this package includes:

1. a Nuxt development scaffold,
2. reusable frontend components,
3. safe stubs for login/betting/session-sensitive surfaces,
4. Playwright extraction scripts that can be run from a local machine with normal DNS/browser access,
5. a CSS cleaner that removes Vue scoped selectors such as `[data-v-xxxxxxx]`.

## What was not copied

Backend logic was intentionally not copied:

- login/session handling,
- wallet/balance handling,
- betting submission logic,
- payment/deposit/withdrawal logic,
- private API requests,
- tokens, cookies, credentials, or local storage values.

## Recommended migration workflow

```bash
npm install
npx playwright install chromium
npm run extract
npm run clean-css
node scripts/convert-to-nuxt.mjs .migration/raw/runtime-dom.html
npm run dev
```

Open `/runtime-preview` after conversion to inspect the captured DOM page before replacing `app/pages/index.vue`.

To replace the homepage with sanitized runtime DOM:

```bash
node scripts/convert-to-nuxt.mjs .migration/raw/runtime-dom.html --replace-index
```

## Folder mapping

- `app/app.vue` — Nuxt app shell
- `app/pages/index.vue` — scaffolded homepage
- `app/components/` — reusable UI sections
- `app/pages/` — homepage plus placeholder routes for indexed public paths
- `app/assets/css/extracted.css` — cleaned CSS target file
- `scripts/extract-site.mjs` — Playwright runtime capture
- `scripts/clean-css.mjs` — scoped selector and duplicate cleanup
- `scripts/convert-to-nuxt.mjs` — runtime DOM to Nuxt page helper
