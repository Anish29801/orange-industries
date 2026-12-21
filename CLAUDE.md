# Project instructions

## Current project

**Orange Industries** website (Owner: **David Smith**). Source of truth:
[`CLIENT.md`](./CLIENT.md). Remote repository:
`https://github.com/Anish29801/orange-industries` (public).

This repository started from the `luma-fresh-nextjs-template` starter and is being
transitioned to the full Orange Industries website described in `CLIENT.md`.

## Stack and constraints

- Next.js 16 (App Router), React 19, TypeScript (`strict`), Tailwind CSS v4.
- `lucide-react` for UI icons (inline SVG for social brand icons only).
- `next/image` and `next/font/google` (`Manrope` only).
- `resend` (to be installed) for `POST /api/enquiry` email delivery.
- `zod` (optional/lightweight — check plan before adding) for request/form validation.
- **No other UI or animation libraries.** Do not use `three` or `framer-motion` for the
  3D globe (it uses CSS 3D transforms). Removing unused `three` from `package.json` is
  part of cleanup.
- Application code lives under `src/`; `@/*` resolves to `src/*`.

## Paths

- `src/content/site.ts` — all company copy and data (`TODO:` for unknown values).
- `src/content/images.ts` — verified `images.unsplash.com` URLs, alt text, source pages.
- `src/app/` — `/`, `/about`, `/products`, `/services`, `/contact`, `not-found.tsx`,
  `sitemap.ts`, `robots.ts`, `globals.css`, `layout.tsx`, `api/health/route.ts`,
  `api/enquiry/route.ts`.
- `src/components/` — `layout/` (Navbar, Footer), `theme/` (ThemeToggle), `enquiry/`
  (EnquiryForm, EnquiryPopup), `gallery/3d/GlobeGallery.tsx`.
- `src/types/` — `api.ts`, `gallery.ts`, `enquiry.ts`.
- `public/logo.png` — trimmed version of `assets/logo_big.png`.

## Implementation rules

- **No invented facts.** No made-up address, phone, email, founding year, stats,
  certifications, clients, or testimonials. Hide contact links/social icons whose value
  starts with `TODO:`.
- **Brand palette:** primary `#FD5200`, secondary `#FD6101`; light surface `#FFFFFF`,
  soft `#FFF6F0`, ink `#17171A`; dark page `#0F0F12`, cards `#1A1A1F`, text `#F4F4F5`.
  Orange buttons use large bold labels. Body text is ink/light text — never small orange
  body text. Keep logo on a white panel in dark mode and dark footer.
- **Theme toggle:** icon-only Sun/Moon button in navbar (no visible text, descriptive
  `aria-label`), visible on desktop and mobile outside the drawer. Default to
  `prefers-color-scheme`, persist in `localStorage`, apply before first paint (no FOUC).
- **Navbar:** About, Products, Services, Contact + Enquire button + theme toggle. No
  "Home" link on desktop or mobile. Sticky, active-page state, accessible mobile drawer.
- **Enquiry popup:** ~1.5 s delay on first landing, once per `sessionStorage`, never
  auto-opens on `/contact` or 404. Focus trap, scroll lock, Esc/backdrop close, focus
  restore. Shared `EnquiryForm` with `/contact`. Client + server validation, honeypot,
  basic rate limit, Resend delivery (`RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`,
  `ENQUIRY_FROM_EMAIL`). Never fake success.
- **3D Globe:** Adapt only `GlobeGallery.tsx` + `GalleryImage` from
  `https://github.com/Anish29801/3d_animations` at commit `0800dc0`. 12 industrial
  Unsplash images, click navigates to `/products` (no lightbox), ref-based transforms,
  pause off-screen / hidden tab, reduced motion, `touch-action: pan-y`, brand colors,
  both themes, no demo caption.
- **Images:** `images.unsplash.com` only for content images (verify HTTP 200 and
  subject). Configure `images.remotePatterns` in `next.config.ts`. Preload only hero.
  At least one image per page including 404.
- **Do not commit secrets.** Keep `.env*` ignored except `!.env.example`.

## Verification

Run `npm run lint`, `npx tsc --noEmit`, and `npm run build`, plus browser checks at
360, 768, 1024, and 1440 px. Report exact failures; never claim an unrun check passed.
