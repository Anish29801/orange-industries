# Implementation checklist

Checklist aligned with [`CLIENT.md`](./CLIENT.md) and [`PLAN.md`](./PLAN.md).

## Completed (setup & documentation)

- [x] Create public GitHub repository `Anish29801/orange-industries`.
- [x] Initialize local Git repository on `main` and wire `origin` remote.
- [x] Read `CLIENT.md` and inspect local assets (`assets/logo_big.png`,
      `assets/logo_small_for_animation.png`, `assets/ceo_david_smith.png`).
- [x] Update `README.md`, `AGENTS.md`, `CLAUDE.md`, `PLAN.md`, `TASKS.md`, `REPORT.md`,
      and `ai_context/README.md`.

## Pending implementation (after plan approval)

### Task 1 — Foundation, branch, assets & config
- [ ] Create `feature/orange-industries-site` branch.
- [ ] Trim `assets/logo_big.png` margins → `public/logo.png`.
- [ ] Generate gear-mark favicon (`src/app/icon.png` / `src/app/favicon.ico`).
- [ ] Update `package.json`, install `resend` (and `zod` if approved), handle unused `three`.
- [ ] Allow `!.env.example` in `.gitignore` and create `.env.example`.
- [ ] Add `images.unsplash.com` to `images.remotePatterns` in `next.config.ts`.

### Task 2 — Content & verified Unsplash images
- [ ] Source and HTTP-200-verify real industrial photos on `images.unsplash.com`.
- [ ] Create `src/content/images.ts` with URLs, alt text, and source pages.
- [ ] Create `src/content/site.ts` with company copy and `TODO:` for unknown facts.

### Task 3 — Design tokens, Manrope & theme system
- [ ] Replace `src/app/globals.css` with Orange Industries light/dark tokens.
- [ ] Update `src/app/layout.tsx` (`Manrope` font, pre-paint theme script, metadata).
- [ ] Rebuild `src/components/theme/ThemeToggle.tsx` (icon-only Moon/Sun, `aria-label`).

### Task 4 — Enquiry API
- [ ] Create `src/types/enquiry.ts` and shared validation helpers.
- [ ] Create `src/utils/rateLimit.ts`.
- [ ] Create `src/app/api/enquiry/route.ts` (Resend, honeypot, rate limit, never fake success).

### Task 5 — Shell & enquiry popup
- [ ] Create `EnquiryForm`, `EnquiryPopup`, and `EnquiryProvider`.
- [ ] Rebuild `Navbar` (About, Products, Services, Contact, Enquire, toggle; no Home).
- [ ] Rebuild 8-part `Footer` (white panel logo in dark mode, hide `TODO:` links, back-to-top).

### Task 6 — 3D Product Globe
- [ ] Adapt `GlobeGallery.tsx` + `GalleryImage` from `Anish29801/3d_animations` @ `0800dc0`.
- [ ] 12 industrial images, brand colors, both themes, ref transforms, pause off-screen/hidden,
      reduced motion, `touch-action: pan-y`, click → `/products`.

### Task 7 — Pages & SEO
- [ ] Build `/`, `/about`, `/products`, `/services`, `/contact`, and `not-found.tsx`.
- [ ] Add unique title, description, and Open Graph metadata per page.
- [ ] Add `src/app/sitemap.ts` and `src/app/robots.ts`.

### Task 8 — Done-when verification (`CLIENT.md` §11)
- [ ] `npm run lint`, `npx tsc --noEmit`, and `npm run build` pass.
- [ ] Five pages work and unknown URL shows custom 404.
- [ ] No "Home" link in the navbar (desktop or mobile).
- [ ] Popup behaves per §6 and a test enquiry arrives by email.
- [ ] Sun/Moon toggle has no visible text, both themes readable, choice survives reload.
- [ ] Exactly one 3D animation, smooth on mobile.
- [ ] No broken images and no console errors across 360 / 768 / 1024 / 1440 px.
- [ ] `README.md` explains setup, env vars, and lists every remaining `TODO:`.
