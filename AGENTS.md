# Contribution guide

This repository is the **Orange Industries** corporate website built with Next.js 16
(App Router), React 19, TypeScript (`strict`), and Tailwind CSS v4.
[`CLIENT.md`](./CLIENT.md) is the source of truth for requirements.

## Code ownership

- `src/app/` owns routes (`/`, `/about`, `/projects`, `/services`, `/contact`, plus
  `/products` permanent redirect to `/projects`),
  `not-found.tsx`, `sitemap.ts`, `robots.ts`, metadata, global CSS, favicon, and API
  route handlers (`/api/health`, `/api/enquiry`).
- `src/components/` owns reusable interface components (layout, theme, enquiry form &
  popup, 3D globe gallery, UI sections).
- `src/content/` owns company copy (`site.ts`) and verified Unsplash media (`images.ts`).
- `src/types/` owns shared TypeScript contracts (`api.ts`, `gallery.ts`, `enquiry.ts`).
- `src/utils/` owns reusable infrastructure helpers (validation, rate limit, Axios client).
- `public/` holds only trimmed brand logo (`public/logo.png`) and any explicitly
  approved local brand assets.
- `README.md` is the canonical setup, environment variable, and `TODO:` guide.
- `ai_context/README.md` is the canonical short-form AI project context.

Update documentation when a change alters setup, routes, dependencies, or behavior.
Keep examples aligned with the actual scripts and source tree; never retain plans or
status claims that were not verified.

## Change checklist

1. Never invent company facts — mark unknowns `TODO:` in `src/content/site.ts` and hide
   contact/social links whose value is still `TODO:`.
2. Never add a "Home" link to the navbar (desktop or mobile); the logo links to `/`.
3. Keep the theme toggle icon-only (`aria-label`, no visible text), visible on desktop
   and mobile outside the drawer, persisted in `localStorage`, and applied before first
   paint.
4. Use shared CSS tokens for all theme-dependent colors; support light and dark themes
   everywhere (including popup, forms, footer, globe, and 404). Keep the logo on a white
   panel in dark mode / dark footer.
5. Never install `three`, `framer-motion`, or extra UI/animation libraries unless
   explicitly approved; the 3D globe uses CSS 3D transforms.
6. Never show enquiry success if Resend fails or env vars are missing.
7. Validate every Unsplash image URL returns HTTP 200 and matches its industrial subject.
8. Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` before claiming a change
   is verified; report any gate that could not be run.
