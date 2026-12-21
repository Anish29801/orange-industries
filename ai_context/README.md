# Orange Industries — AI Project Context

## Overview

Corporate website for **Orange Industries** (Owner: **David Smith**).
Source of truth: [`../CLIENT.md`](../CLIENT.md).
GitHub repo (public): `https://github.com/Anish29801/orange-industries`.

> **Current repo state:** Docs updated and GitHub repo created; `src/` still holds the
> `luma-fresh-nextjs-template` starter pending approval of [`../PLAN.md`](../PLAN.md).

## Stack

- Next.js 16 (App Router), React 19, TypeScript (`strict`), Tailwind CSS v4.
- `lucide-react` (inline SVG for social brand icons only).
- `next/image` and `next/font/google` (`Manrope`).
- `resend` (planned) for `POST /api/enquiry`.
- No other UI or animation libraries (`three` / `framer-motion` NOT used for the globe).

## Key architecture decisions

- **Routes:** `/`, `/about`, `/products`, `/services`, `/contact`, `not-found.tsx`,
  `sitemap.ts`, `robots.ts`, `POST /api/enquiry`, `GET /api/health`.
- **Single source of truth for data:** `src/content/site.ts` (`TODO:` for all unknown
  facts; never invent facts; hide contact/social links whose value is still `TODO:`).
- **Single source of truth for photos:** `src/content/images.ts` (all content images
  from `images.unsplash.com`, verified HTTP 200 and matching industrial subjects).
- **Theme:** Light (`#FFFFFF`, soft `#FFF6F0`, ink `#17171A`) and dark (`#0F0F12`,
  card `#1A1A1F`, text `#F4F4F5`) with brand orange `#FD5200` / `#FD6101`. Default to
  `prefers-color-scheme`, persist in `localStorage`, apply before first paint (no FOUC).
  Logo sits on a white panel in dark mode and dark footer.
- **Navbar:** Sticky, logo → `/`, links **About, Products, Services, Contact** (NO
  "Home" link), **Enquire** button, icon-only Sun/Moon theme toggle (`aria-label`, no
  visible text, visible on desktop and mobile outside drawer).
- **Enquiry popup & form:** Shared `EnquiryForm` for popup and `/contact`. Auto-opens
  ~1.5 s after first landing, once per `sessionStorage`, skipped on `/contact` and 404.
  Focus trap, scroll lock, Esc/backdrop close, focus restore. Client + server validation,
  honeypot, basic rate limit. Sends via Resend (`RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`,
  `ENQUIRY_FROM_EMAIL`). **Never show success unless the email was actually sent.**
- **3D Globe:** Exactly one 3D animation, adapted from
  `https://github.com/Anish29801/3d_animations` @ `0800dc0` (`GlobeGallery.tsx` +
  `GalleryImage`). CSS 3D transforms, 12 industrial Unsplash images, click → `/products`,
  ref-based transforms, pause off-screen / hidden tab, reduced motion,
  `touch-action: pan-y`.
- **Local assets:** `assets/logo_big.png` (trim to `public/logo.png`),
  `assets/logo_small_for_animation.png`, `assets/ceo_david_smith.png` (see open question
  in `PLAN.md` regarding `CLIENT.md` §8).

## Guardrails

- Do not invent addresses, phones, emails, founding years, stats, certifications,
  clients, or testimonials.
- Do not add a "Home" link to the navbar or visible text to the theme toggle.
- Do not use `cdn.dummyjson.com` URLs or unverified image URLs.
- Do not claim lint, typecheck, build, or email tests passed without running them.
- Keep `.env*` ignored except `!.env.example`; never commit secrets.
