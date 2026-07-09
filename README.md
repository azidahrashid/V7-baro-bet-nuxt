# BAROBET Nuxt Frontend Recreation

This project is a cleaned and rebuilt Nuxt frontend recreation for `https://baro.bet` for development and testing purposes only.

It does **not** implement real gambling, betting, wallet, payment, deposit, withdrawal, real user accounts, private API access, scraping credentials, or backend integrations. Login and registration are frontend-only demo modals with basic client-side validation.

## What was rebuilt

- Sticky two-tier Korean header with logo, utility links, language chips, desktop navigation, and mobile menu.
- Dark/gold gaming visual system: gradients, gold borders, shadows, rounded panels, card hover states, and responsive spacing.
- Homepage section order: hero/title area, quick login panel, notice strip, category cards, promotional banners, sports board, game lobby, and footer.
- Sports prematch layout with league sorting, `승무패`, `Loading...`, `데이터가 없습니다.`, pagination, and betting slip UI.
- Game/category routes for sports, live sports, casino, slot, mini-game, virtual game, events, notices, support, guide, my page, and fallback pages.
- Frontend-only login and register modals with validation.
- Local SVG logo/mark assets to avoid broken hotlinks and protected external assets.
- GitHub Pages workflow and static generation support.

## Install and run

```bash
npm install
npm run dev
```

The app will start in Nuxt dev mode. Open the local URL printed by Nuxt.

## Build

```bash
npm run build
```

This has been tested in the rebuild environment and completed successfully.

## Static generation / GitHub Pages

```bash
npm run generate
```

For repository pages, set the Nuxt base URL:

```bash
NUXT_APP_BASE_URL=/your-repository-name/ npm run generate
```

The included GitHub Actions workflow uses:

```bash
npm ci
NUXT_APP_BASE_URL="/${{ github.event.repository.name }}/" npm run generate
```

and deploys `.output/public` to GitHub Pages.

## Project structure

```text
baro-bet-nuxt/
├─ app/
│  ├─ app.vue
│  ├─ assets/
│  │  ├─ css/extracted.css
│  │  └─ images/barobet-logo.svg, barobet-mark.svg
│  ├─ components/
│  │  ├─ AuthModal.vue
│  │  ├─ BettingStub.vue
│  │  ├─ CategoryStrip.vue
│  │  ├─ Footer.vue
│  │  ├─ GameLobby.vue
│  │  ├─ Header.vue
│  │  ├─ HeroSection.vue
│  │  ├─ NavigationMenu.vue
│  │  ├─ NoticeTicker.vue
│  │  ├─ PromoBanners.vue
│  │  ├─ RouteHero.vue
│  │  ├─ SectionTitle.vue
│  │  └─ SportsBoard.vue
│  ├─ composables/
│  │  ├─ useDemoUi.ts
│  │  └─ useStubAuth.ts
│  └─ pages/
│     ├─ index.vue
│     ├─ [...slug].vue
│     ├─ sports/prematch.vue
│     ├─ sports/live.vue
│     ├─ casino/index.vue
│     ├─ slot/index.vue
│     ├─ games/index.vue
│     ├─ games/ntry.vue
│     ├─ games/bet365virtual.vue
│     ├─ event/index.vue
│     ├─ notice/index.vue
│     ├─ support/index.vue
│     ├─ guide/index.vue
│     └─ mypage/index.vue
├─ public/.nojekyll
├─ scripts/
├─ nuxt.config.ts
├─ package.json
├─ package-lock.json
├─ MIGRATION_REPORT.md
└─ README.md
```

## Routes included

- `/`
- `/sports/prematch`
- `/sports/live`
- `/casino`
- `/slot`
- `/games`
- `/games/ntry`
- `/games/bet365virtual`
- `/event`
- `/notice`
- `/support`
- `/guide`
- `/mypage`
- fallback route for unmatched menu paths

## Safety restrictions preserved

This package intentionally excludes:

- real login/session handling,
- real user accounts,
- betting submission,
- wallet/balance handling,
- payment, deposit, or withdrawal logic,
- private API requests,
- scraped cookies/tokens/local storage,
- protected/private assets.

## Optional runtime extraction scripts

The original scaffold included scripts for Playwright-based runtime extraction. They remain in `scripts/` for future authorised analysis, but this rebuilt version does not depend on them to run or build. To use extraction locally, install Playwright separately:

```bash
npm install -D playwright
npx playwright install chromium
npm run extract
```

Use only public, authorised, non-credentialed access. Do not store cookies, tokens, private account data, or backend payloads.
