# Orange Industries

Corporate website for **Orange Industries** (Owner: **David Smith**), built from
[`CLIENT.md`](./CLIENT.md) with Next.js 16 (App Router), React 19, TypeScript (strict),
and Tailwind CSS v4.

> **Current status:** Repository initialized and linked to
> [`Anish29801/orange-industries`](https://github.com/Anish29801/orange-industries).
> Documentation has been updated to match [`CLIENT.md`](./CLIENT.md). The `src/` tree
> still holds the starter template (`luma-fresh-nextjs-template`) pending plan approval
> and phased implementation. See [`PLAN.md`](./PLAN.md) and [`TASKS.md`](./TASKS.md).

## Client & factual policy

- **Company:** Orange Industries
- **Owner:** David Smith
- **Goal:** Present the company and collect customer enquiries
- **Source assets:** `assets/logo_big.png` (1536×1024 RGBA), `assets/logo_small_for_animation.png` (1254×1254 RGBA), and `assets/ceo_david_smith.png` (1254×1254 RGB)
- **Strict truthfulness:** No invented address, phone, email, founding year, statistics,
  certifications, clients, or testimonials. Once implemented, all company data and copy
  will live in `src/content/site.ts`, with unknown values marked `TODO:`. Contact links
  and social icons whose values remain `TODO:` will be hidden in the UI.

## Planned pages & features

| Route | Purpose |
|---|---|
| `/` | Hero with image and "Enquire now", company intro, 3D globe showcase (12 industrial Unsplash images), service highlights, CTA |
| `/about` | Story, mission, values, message from David Smith |
| `/products` | Product category cards with image, description, and "Enquire" button |
| `/services` | Service cards and simple process timeline |
| `/contact` | Enquiry form, contact details, map area (`TODO:` until address is known) |
| `not-found.tsx` | Custom 404 with logo, image, short message, and links to `/` and `/contact` |
| `POST /api/enquiry` | Server-validated enquiry handler using Resend (honeypot + basic rate limit) |
| `GET /api/health` | Typed liveness endpoint (already present in starter) |

Key requirements from [`CLIENT.md`](./CLIENT.md):

- **Navbar:** Sticky with **About, Products, Services, Contact**, an **Enquire** popup
  trigger, and an icon-only Sun/Moon theme toggle (`aria-label`, no visible text,
  visible on desktop and mobile without opening the drawer). **No "Home" link** — the
  logo links to `/`.
- **Enquiry popup:** Shared `EnquiryForm` component, auto-opens ~1.5 s after first visit
  once per `sessionStorage` session (never on `/contact` or 404), focus trap, scroll
  lock, Esc/backdrop close, focus restore. Never reports success unless Resend confirms
  delivery.
- **3D Globe:** Exactly one 3D animation adapted from
  [`Anish29801/3d_animations`](https://github.com/Anish29801/3d_animations) at commit
  `0800dc0` (`GlobeGallery.tsx` + `GalleryImage` type), using CSS 3D transforms (no
  `three` or `framer-motion` needed), ref-based transforms, off-screen/hidden-tab pause,
  reduced-motion support, and `touch-action: pan-y`.
- **Images:** Content photos from `images.unsplash.com` (verified HTTP 200 and
  documented in `src/content/images.ts`). Only logo and favicon are local per
  `CLIENT.md` §8 (local `assets/ceo_david_smith.png` use pending confirmation).
- **Footer:** 8-part detailed footer on every page (CTA strip, logo on white panel in
  dark mode + description, quick links, product categories, services, contact, social
  links, bottom bar with © year, owner David Smith, back-to-top button).
- **SEO & quality:** Per-page metadata & Open Graph, `sitemap.ts`, `robots.ts`, gear
  mark favicon, WCAG AA contrast, mobile-first checks at 360 / 768 / 1024 / 1440 px,
  Lighthouse 90+ target.

## Design tokens (target)

| Token | Light | Dark |
|---|---|---|
| Primary orange | `#FD5200` | `#FD5200` |
| Secondary orange | `#FD6101` | `#FD6101` |
| Background | `#FFFFFF` (soft `#FFF6F0`) | `#0F0F12` |
| Card surface | `#FFFFFF` | `#1A1A1F` |
| Body text / ink | `#17171A` | `#F4F4F5` |

- **Font:** `Manrope` via `next/font/google`
- **Icons:** `lucide-react` (inline SVG for social brand icons)
- **Theme persistence:** Follows `prefers-color-scheme` by default, persists explicit
  choice in `localStorage`, and applies before first paint via an inline script to
  prevent theme flash.

## Run locally

Requirements: Node.js 20 or newer and npm.

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Health check:
[http://localhost:3000/api/health](http://localhost:3000/api/health) returns
`{"data":{"status":"ok"}}`.

## Verify changes

```powershell
npm run lint
npx tsc --noEmit
npm run build
```

Current scripts in `package.json`: `dev`, `build`, `start`, `lint`.

## Environment variables (planned for enquiry API)

Once `POST /api/enquiry` is implemented, copy `.env.example` to `.env.local` and set:

| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | Yes (for email) | Resend API key |
| `ENQUIRY_TO_EMAIL` | Yes (for email) | Destination email for enquiries |
| `ENQUIRY_FROM_EMAIL` | Yes (for email) | Verified sender address in Resend |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical URL for Open Graph, `sitemap.ts`, `robots.ts` |
| `NEXT_PUBLIC_API_BASE_URL` | Optional | Base URL for `src/utils/axiosInstance.ts` (defaults to same-origin) |

If the Resend variables are missing, `POST /api/enquiry` will return an error state and
never claim success.

## Remaining `TODO:` items

Unknown client facts to collect before launch (will live in `src/content/site.ts`):

- `TODO:` Company founding year and full company story
- `TODO:` Physical street address (and map embed/coordinates for `/contact`)
- `TODO:` Phone number
- `TODO:` Public contact email
- `TODO:` Business hours
- `TODO:` Social media URLs
- `TODO:` Confirmed product categories and descriptions
- `TODO:` Confirmed services list and process steps
- `TODO:` Production domain (`NEXT_PUBLIC_SITE_URL`) and Resend sender/recipient emails
- `TODO:` Confirmation on whether `assets/ceo_david_smith.png` and `assets/logo_small_for_animation.png` should be used or kept strictly out of `public/`

## Current project map (starter state)

```text
assets/
├── ceo_david_smith.png
├── logo_big.png
└── logo_small_for_animation.png
src/
├── app/
│   ├── api/health/route.ts    # Typed GET health-check handler
│   ├── favicon.ico
│   ├── globals.css            # Current starter tokens (to be replaced)
│   ├── layout.tsx             # Current starter layout (to be replaced)
│   └── page.tsx               # Current starter page (to be replaced)
├── components/
│   ├── layout/                # Starter Navbar and Footer (to be replaced)
│   └── theme/                 # Starter ThemeToggle (to be replaced)
├── types/api.ts               # Shared API response types
└── utils/axiosInstance.ts     # Shared Axios client
```

## Documentation

- [`CLIENT.md`](./CLIENT.md) — client specification and acceptance criteria (source of truth).
- [`PLAN.md`](./PLAN.md) — phased Epic → Tasks → Subtasks implementation plan.
- [`TASKS.md`](./TASKS.md) — implementation checklist and verification status.
- [`AGENTS.md`](./AGENTS.md) — contribution rules and code ownership.
- [`CLAUDE.md`](./CLAUDE.md) — coding and architecture conventions.
- [`REPORT.md`](./REPORT.md) — status log, baseline audit, and verification results.
- [`ai_context/README.md`](./ai_context/README.md) — concise AI project context.
