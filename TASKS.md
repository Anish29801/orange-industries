# Implementation checklist

Aligned with [`CLIENT.md`](./CLIENT.md) and [`PLAN.md`](./PLAN.md).

## Completed

- [x] Create public GitHub repository `Anish29801/orange-industries`, push baseline `main`, and branch `feature/orange-industries-site`.
- [x] Trim `assets/logo_big.png` → `public/logo.png` (`1495×547` RGBA).
- [x] Generate multi-size `src/app/favicon.ico` (`16, 24, 32, 48, 64, 128, 256 px`), `src/app/icon.png`, and `src/app/apple-icon.png` from `assets/logo_small_for_animation.png`.
- [x] Optimize approved owner portrait `assets/ceo_david_smith.png` → `public/ceo-david-smith.png` (`800×800`).
- [x] Remove unused `three`, install `resend` and `zod`, add `!.env.example` in `.gitignore`, create `.env.example`, configure `images.remotePatterns` in `next.config.ts`.
- [x] Source and visually verify 16 real industrial `images.unsplash.com` photos (HTTP 200) in `src/content/images.ts`.
- [x] Create `src/content/site.ts` with `TODO:` markers for unknown facts and `isTodo()` helper to hide unconfigured links/socials.
- [x] Implement Orange Industries light/dark tokens, `Manrope` via `next/font/google`, inline pre-paint anti-FOUC script, and icon-only `ThemeToggle`.
- [x] Build `POST /api/enquiry` (Zod validation, honeypot, rate limiting, Resend delivery, explicit `503` when env vars missing).
- [x] Build shared `EnquiryForm`, `EnquiryPopup`, `EnquiryProvider`, sticky `Navbar` (no "Home" link, accessible mobile drawer), and 8-part `Footer` (white panel logo, back-to-top).
- [x] Adapt CSS-3D `GlobeGallery.tsx` from `Anish29801/3d_animations` @ `0800dc0` (ref transforms, off-screen/hidden pause, reduced motion, `touch-action: pan-y`, 12 industrial images, click → `/Projects`).
- [x] Build `/`, `/about`, `/Projects`, `/services`, `/contact`, `not-found.tsx`, `sitemap.ts`, and `robots.ts` with unique metadata & Open Graph tags.
- [x] Add minimal `netlify.toml` for Netlify CLI deployment.
- [x] Pass `npm run lint`, `npx tsc --noEmit`, and `npm run build`.
- [x] Verify all routes, icons, API error/rate-limit codes, popup behavior, theme persistence, overflow across 360 / 768 / 1024 / 1440 px, and zero broken images in Playwright.

## Pending external / client inputs

- [ ] Supply `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` and verify a real test enquiry email arrives.
- [ ] Replace `TODO:` company facts in `src/content/site.ts` (founding year, address, phone, email, hours, social URLs, map embed URL, confirmed catalog).
- [ ] Optional: run mobile Lighthouse audit (Perf/A11y/BP/SEO 90+ target) against the live Netlify URL.
