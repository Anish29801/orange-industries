# Orange Industries

Corporate website for **Orange Industries** (Owner: **David Smith**), built from
[`CLIENT.md`](./CLIENT.md) with Next.js 16 (App Router), React 19, TypeScript (strict),
and Tailwind CSS v4.

- **GitHub repository:** [`Anish29801/orange-industries`](https://github.com/Anish29801/orange-industries) (public)
- **Active feature branch:** `feature/orange-industries-site`

## Features & routes

| Route | Purpose |
|---|---|
| `/` | Hero with property towers image & "Enquire now", company intro, CSS-3D Product Globe (12 building/property images), service highlights, live `Testimonials` section (`randomuser.me` gender-matched sample profiles) |
| `/about` | Story, mission, values, and message from David Smith (using approved local portrait `public/ceo-david-smith.png`) |
| `/Projects` | Six industrial product category cards with verified imagery, details, and "Enquire" buttons that pre-select the category |
| `/services` | Six service cards and a four-step process timeline |
| `/contact` | Shared `EnquiryForm`, contact details (hiding any `TODO:` value), and map area (`TODO:` until street address is confirmed) |
| `not-found.tsx` | Custom 404 with logo, industrial image, message, and links to `/` and `/contact` (skips auto-popup) |
| `POST /api/enquiry` | Zod-validated Resend enquiry endpoint with honeypot and IP rate limiting (returns explicit error if env vars are missing) |
| `GET /api/health` | Typed liveness endpoint returning `{"data":{"status":"ok"}}` |
| `/sitemap.xml`, `/robots.ts` | SEO sitemap and robots directives |

## Key implementation notes

- **Brand assets & icons:**
  - `public/logo.png` — trimmed from `assets/logo_big.png` (`1495×547` RGBA, pure orange `#FD5400` on transparent background). Floats directly without a boxy white panel on both light and dark themes (per user feedback overriding `CLIENT.md` §3).
  - `src/app/favicon.ico` — multi-size `.ico` (`16, 24, 32, 48, 64, 128, 256 px`), `src/app/icon.png` (`512×512`), and `src/app/apple-icon.png` (`180×180`, white background), all generated from `assets/logo_small_for_animation.png`.
  - `public/ceo-david-smith.png` — resized (`800×800`) from `assets/ceo_david_smith.png` as an approved exception to `CLIENT.md` §8 for the `/about` message from David Smith.
- **Theme system:** Light (`#FFFFFF`, soft `#FFF6F0`, ink `#17171A`) and dark (`#0F0F12`, card `#1A1A1F`, text `#F4F4F5`) with brand orange `#FD5200` / `#FD6101`. Defaults to `prefers-color-scheme`, persists in `localStorage` (`orange-industries-theme`), and applies via an inline pre-paint script in `src/app/layout.tsx` to prevent theme flash. Icon-only Sun/Moon toggle (`aria-label`, zero visible text) stays visible on desktop and mobile outside the drawer.
- **Navbar:** Sticky, logo links to `/`, **About, Projects, Services, Contact**, theme toggle, **Enquire** button, and accessible mobile drawer. **No "Home" link** on desktop or mobile.
- **Enquiry popup:** Auto-opens ~1.5 s after first landing, once per `sessionStorage` session, never on `/contact` or 404. Focus trap, body scroll lock, Esc/backdrop/close button dismissal, and focus restoration. Leads directly to the Google Form configured in `siteConfig.googleFormUrl` (`TODO:` placeholder until provided; falls back cleanly to `/contact` until set). `/contact` keeps the inline `EnquiryForm` (`POST /api/enquiry` with Zod validation, honeypot, rate limiting, and Resend delivery).
- **3D Product Globe:** Single 3D animation on `/`, adapted from [`Anish29801/3d_animations`](https://github.com/Anish29801/3d_animations) at commit `0800dc0` (`GlobeGallery.tsx` + `GalleryImage`). Uses CSS 3D transforms updated via refs (no React re-render per frame), `IntersectionObserver` + `visibilitychange` pause, `prefers-reduced-motion` support, `touch-action: pan-y`, brand colors, both themes, and click-to-navigate to `/Projects`. `three` was removed from `package.json`.
- **Images:** All content photos in `src/content/images.ts` load from `images.unsplash.com`, returned HTTP 200 (`image/jpeg`), and were visually verified on a contact sheet as exterior building/property photographs (keeping `public/logo.png`, favicon/icons, and `public/ceo-david-smith.png` unchanged).

## Run locally

Requirements: Node.js 20+ and npm.

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Health check:
[http://localhost:3000/api/health](http://localhost:3000/api/health).

## Environment variables

Copy `.env.example` to `.env.local` and set:

| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | Yes (for email) | Resend API key |
| `ENQUIRY_TO_EMAIL` | Yes (for email) | Destination inbox for website enquiries |
| `ENQUIRY_FROM_EMAIL` | Yes (for email) | Verified sender address in Resend |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical URL for Open Graph, `sitemap.xml`, `robots.txt` |
| `NEXT_PUBLIC_API_BASE_URL` | Optional | Base URL for `src/utils/axiosInstance.ts` (defaults to same-origin) |

Without the three Resend variables configured, `POST /api/enquiry` returns HTTP `503`
and shows an explicit error message — it never fakes success.

## Verify changes

```powershell
npm run lint
npx tsc --noEmit
npm run build
```

## Deploy with Netlify CLI

`netlify.toml` defines `command = "npm run build"`. Set `RESEND_API_KEY`,
`ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`, and `NEXT_PUBLIC_SITE_URL` in Netlify
project environment variables before expecting live enquiry emails to deliver.

## Remaining `TODO:` items

Unknown client facts in [`src/content/site.ts`](./src/content/site.ts) (contact links
and social icons with `TODO:` values are automatically hidden in the UI):

- `TODO:` Replace sample `randomuser.me` testimonials in `src/components/ui/Testimonials.tsx` with verified client quotes
- `TODO:` Google Form URL for the enquiry popup (`googleFormUrl` in `src/content/site.ts`)
- `TODO:` Company founding year and verified history milestones
- `TODO:` Physical street address and Google Maps embed URL (`contact.address`, `contact.mapEmbedUrl`)
- `TODO:` Public phone number (`contact.phone`)
- `TODO:` Public contact email (`contact.email`)
- `TODO:` Business hours (`contact.hours`)
- `TODO:` Social media URLs (LinkedIn, X, Facebook, Instagram, YouTube)
- `TODO:` Final product categories/SKUs confirmed by David Smith
- `TODO:` Final services and process steps confirmed by David Smith
- `TODO:` Live Resend API key, verified sender domain, and destination email env vars

## Documentation

- [`CLIENT.md`](./CLIENT.md) — client specification (source of truth).
- [`PLAN.md`](./PLAN.md) — phased implementation plan.
- [`TASKS.md`](./TASKS.md) — implementation and verification checklist.
- [`AGENTS.md`](./AGENTS.md) — contribution guide and code ownership.
- [`CLAUDE.md`](./CLAUDE.md) — coding and project conventions.
- [`REPORT.md`](./REPORT.md) — verification results and deployment log.
- [`ai_context/README.md`](./ai_context/README.md) — concise AI project context.
