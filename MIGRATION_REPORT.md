# BAROBET Nuxt Migration / Change Report

Generated: 2026-07-10
Target: `https://baro.bet`

## Source inspection result

The public page exposed to crawler access rendered only a JavaScript loading shell. Public search snippets still exposed stable visible text and routes, including:

- `BAROBET`
- Korean homepage/service copy mentioning `2만여개 이상의 다양한 게임`
- `/sports/prematch`
- `/games`
- `/games/ntry`
- `리그별 정렬`
- `승무패`
- `Loading...`
- `데이터가 없습니다.`
- `로그인`
- `아직 회원이 아니신가요? 신규회원가입`
- `이벤트`

Because full authenticated/runtime DOM and protected assets were not accessible from the execution environment, this version is a high-accuracy structural recreation based on accessible public signals, the existing Nuxt scaffold, and the requested dark/gold Korean gaming UI requirements. It does not copy private assets, backend integrations, hidden APIs, cookies, tokens, or account-specific data.

## Major changes made

### Project structure

Rebuilt the scaffold into a cleaner Nuxt component/page structure:

- `Header.vue` — sticky two-tier header, logo, desktop nav, utility links, language buttons, mobile drawer.
- `NavigationMenu.vue` — shared desktop/mobile menu with Korean categories.
- `AuthModal.vue` — login/register modal with frontend-only validation.
- `HeroSection.vue` — large homepage title/visual panel plus quick login block.
- `CategoryStrip.vue` — main category cards.
- `NoticeTicker.vue` — notice strip.
- `PromoBanners.vue` — static event/support/guide banner area.
- `SportsBoard.vue` — league sorting, sports board, empty data state, pagination.
- `BettingStub.vue` — frontend-only betting slip visual stub.
- `GameLobby.vue` — card-based game sections.
- `Footer.vue` — Korean-style footer links and safety disclaimer.
- `RouteHero.vue` / `SectionTitle.vue` — reusable layout helpers.

### Pages/routes added

Added working pages so clickable links do not lead to broken or empty pages:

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
- catch-all fallback route

### Styling changes

Replaced the generic scaffold CSS with a comprehensive dark/gold visual system:

- dark layered backgrounds,
- gold gradients and border accents,
- rounded game panels,
- sticky header styling,
- responsive grid collapse,
- mobile menu styling,
- modal transitions,
- card hover states,
- Korean text-friendly typography stack,
- local SVG logo/mark usage.

### Frontend behaviour added

- Login button opens login modal.
- Register button opens register modal.
- Mobile menu opens, closes, and navigates.
- Game/category cards either navigate or open the login modal.
- Login validates username/password.
- Register validates username/password confirmation/phone.
- Support form shows demo confirmation without sending data.

## Build verification

The project was installed and verified locally with:

```bash
npm install --include=optional --prefer-offline --ignore-scripts
npm run build
npm run generate
```

`npm run build` completed successfully.
`npm run generate` completed successfully and generated `.output/public`.

The ZIP excludes `node_modules`, `.nuxt`, and `.output`; run `npm install` after extracting.

## Limitations remaining

- Full live runtime DOM/computed styles could not be extracted because public crawler access showed only `Loading...`, and local DNS/browser access to the target domain was unavailable in the execution environment.
- Original protected/private image assets were not copied. Local SVG/CSS replacements were used instead.
- Modal logic is frontend-only and does not authenticate users.
- Betting slip, wallet, balance, deposit, withdrawal, casino/game providers, match data, and API integrations are intentionally not implemented.
- Exact pixel-perfect fidelity would require authorised browser capture of the live hydrated page, including computed CSS and asset dimensions.

## Files intentionally not included

- private keys,
- credentials,
- cookies,
- tokens,
- local/session storage dumps,
- account data,
- backend endpoints,
- protected/private original assets,
- `node_modules`,
- Nuxt build output directories.
