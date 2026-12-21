# Project status & change report

## Delivered

- **Public GitHub repository:** [`Anish29801/orange-industries`](https://github.com/Anish29801/orange-industries) (`main` baseline + `feature/orange-industries-site`).
- **Live Netlify deployment:** [`https://orange-industries.netlify.app`](https://orange-industries.netlify.app) (`netlify-cli`, `netlify.toml`, `NEXT_PUBLIC_SITE_URL` set).
- **Assets & icons:**
  - `public/logo.png` — trimmed from `assets/logo_big.png` (`1495×547` RGBA, pure orange `#FD5400` on transparent background).
  - `src/app/favicon.ico` (multi-size: `16, 24, 32, 48, 64, 128, 256 px`), `src/app/icon.png` (`512×512`), and `src/app/apple-icon.png` (`180×180`) generated from `assets/logo_small_for_animation.png`.
  - `public/ceo-david-smith.png` (`800×800`) — approved local portrait exception for `/about`.
- **Application implemented:**
  - Next.js 16.2.12 (App Router), React 19, TypeScript (`strict`), Tailwind CSS v4, `Manrope`, `lucide-react`, `resend`, `zod`, `axios`. Removed unused `three`.
  - Routes: `/`, `/about`, `/products`, `/services`, `/contact`, `not-found.tsx`, `sitemap.ts`, `robots.ts`, `GET /api/health`, `POST /api/enquiry`.
  - 16 HTTP-200 and visually verified `images.unsplash.com` industrial photos in `src/content/images.ts`.
  - Light/dark theme tokens, inline pre-paint anti-FOUC script, icon-only Sun/Moon toggle (`aria-label`, zero visible text).
  - Sticky `Navbar` (About, Products, Services, Contact — no "Home" link, accessible mobile drawer) and 8-part `Footer` (hides `TODO:` links/socials, back-to-top).
  - Shared `EnquiryForm` + `EnquiryPopup` (1.5 s delay, once/session, skipped on `/contact` & 404, focus trap, scroll lock, Esc/backdrop close, focus restore).
  - Single CSS-3D `GlobeGallery` adapted from `Anish29801/3d_animations` @ `0800dc0` (ref transforms, `IntersectionObserver` + `visibilitychange` pause, reduced motion respected without disabling manual spin toggle, `touch-action: pan-y`, 12 industrial images, click → `/products`).

## Issues caught and resolved during QA & deploy

1. **ESLint `react-hooks/set-state-in-effect` (3 errors):** replaced with `key={defaultInterest}` in `EnquiryPopup`, `useSyncExternalStore` in `GlobeGallery`, and pathname-derived drawer state in `Navbar`.
2. **Mobile `Enquire` button visible at 360px:** moved `.btn-brand` / `.btn-secondary` / `.logo-panel` into `@layer components` so Tailwind `hidden md:inline-flex` works properly.
3. **3D globe vertical card clipping:** adjusted desktop radius (`232`) and vertical factor (`0.72`); verified `globeClip: 0` across all 4 viewports.
4. **Dark mode logo white box:** per user feedback overriding `CLIENT.md` §3, removed the white panel from `.logo-panel` / `.logo-panel-always` so the pure orange transparent logo sits cleanly on `#0F0F12` and `#0A0A0D`.
5. **3D globe animation feel:** increased auto-rotation speed (`13 → 22 deg/s`), added drag/click hint, and kept the Spin button enabled even when `prefers-reduced-motion: reduce` is active. Verified live motion on equatorial card #4 (`EQUATORIAL_ANIMATING: true`).
6. **Netlify `onPostBuild` `Failed publishing static content`:** caused by an old `orange_industries` `next dev` server holding a Windows lock on `.next` (plus parent lockfile warning fixed via `outputFileTracingRoot` and `turbopack.root` in `next.config.ts`). Added `.netlify/**` to `eslint.config.mjs` `globalIgnores`.

## Verification

- `npm run lint` — passed (`0` errors, `0` warnings).
- `npx tsc --noEmit` — passed.
- `npm run build` — passed (zero warnings).
- Local `POST /api/enquiry` checks — invalid (`400`), honeypot (`400`), missing Resend env vars (`503`), rate limit (`429` + `Retry-After: 900`).
- Local Playwright responsiveness matrix — **6 routes × 4 viewports (`360`, `768`, `1024`, `1440 px`) = 0 issues**, 0 broken images, 0 console errors, `globeClip: 0`, `MOBILE_DRAWER_HAS_HOME: false`.
- Local dark-mode audit across all 6 routes + popup — all pages rendered `#0F0F12` / `#1A1A1F` / `#F4F4F5` with clean `dark → light → dark` toggle cycle.
- Local `next start` console check (`/`, `/about`) — **0 errors, 0 warnings**.
- Netlify public badge/HUD script disabled via API (`built_with_badge_enabled: false`); `AFTER_HTML` verified clean (`</html>`).
- Live Netlify smoke test (`https://orange-industries.netlify.app`) — all routes return expected `200`/`404`, `POST /api/enquiry` returns `503` (missing Resend env vars), dark mode (`#0F0F12`), transparent logo (`rgba(0, 0, 0, 0)`), icon-only toggle, zero broken images, no overflow at 1440px, and live equatorial globe rotation (`LIVE_GLOBE_ANIMATING: true`). Remaining single console message is React `#418 (HTML)` triggered solely by Netlify's edge-injected HTML comment inside `<head>` (`https://netlify.new/...`), which is not controllable via `updateSite` on the Free tier.

## Pending items

- Configure `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, and `ENQUIRY_FROM_EMAIL` in Netlify env vars and send a real test enquiry email.
- Replace remaining `TODO:` factual fields in `src/content/site.ts` (see `README.md`).
- Optional: run Lighthouse mobile audit against the live URL.
