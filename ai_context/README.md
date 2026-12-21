# Orange Industries — AI Project Context

## Overview

Corporate website for **Orange Industries** (Owner: **David Smith**).
Source of truth: [`../CLIENT.md`](../CLIENT.md).
GitHub repo (public): `https://github.com/Anish29801/orange-industries`.

## Stack

- Next.js 16.2.12 (App Router), React 19, TypeScript (`strict`), Tailwind CSS v4.
- `lucide-react` (inline SVG for social brand icons only).
- `next/image` (`images.unsplash.com` in `remotePatterns`) and `next/font/google` (`Manrope`).
- `resend` + `zod` for `POST /api/enquiry` (no `three` or `framer-motion`).
- `axios` shared client in `src/utils/axiosInstance.ts`.
- Deployed via Netlify CLI (`netlify.toml`).

## Implemented structure

- `src/content/site.ts` — company copy, `googleFormUrl` (`TODO:` until provided), nav (no Home), products, services, process steps, `TODO:` markers, `isTodo()` helper.
- `src/content/images.ts` — visually verified `images.unsplash.com` exterior building/property photos (HTTP 200) + `globeImages` (12 distinct items).
- `src/types/` — `api.ts`, `enquiry.ts` (Zod schema + response types), `gallery.ts` (`GalleryImage` only).
- `src/utils/` — `axiosInstance.ts`, `rateLimit.ts` (in-memory sliding window per IP).
- `src/components/theme/ThemeToggle.tsx` — icon-only Moon/Sun button, `aria-label`, zero visible text, `orange-industries-theme` in `localStorage`.
- `src/components/enquiry/` — `EnquiryForm`, `EnquiryPopup`, `EnquiryProvider` (`SuppressAutoEnquiryPopup`), `EnquireButton`.
- `src/components/layout/` — sticky `Navbar` (no Home, mobile drawer, icon-only toggle visible outside drawer) and 8-part `Footer` (transparent orange logo on dark surface per user feedback, hides `TODO:` links, back-to-top).
- `src/components/gallery/3d/GlobeGallery.tsx` — sole 3D animation, adapted from `Anish29801/3d_animations` @ `0800dc0` with ref transforms, `IntersectionObserver` + `visibilitychange` pause, reduced motion, `touch-action: pan-y`, click → `/products`.
- `src/app/` — `/`, `/about`, `/products`, `/services`, `/contact`, `not-found.tsx`, `sitemap.ts`, `robots.ts`, `api/health/route.ts`, `api/enquiry/route.ts`, `favicon.ico` (multi-size `.ico`), `icon.png`, `apple-icon.png`.
- `public/` — `logo.png` (trimmed `logo_big.png`) and `ceo-david-smith.png` (approved exception for `/about`).

## Guardrails

- Never invent facts — keep unknowns marked `TODO:` and hide `TODO:` contact/social links.
- Never add a "Home" link to the navbar or visible text to the theme toggle.
- Never move `.btn-brand` / `.btn-secondary` outside `@layer components` (breaks Tailwind `hidden` / responsive utilities).
- Never show enquiry success unless Resend returns a confirmed message ID; keep `503` when env vars are missing.
- Keep `.env*` ignored except `!.env.example`; never commit secrets.
