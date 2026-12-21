# Orange Industries — Implementation Plan

Status: **Draft — awaiting approval before writing code.**
Source of truth: [`CLIENT.md`](./CLIENT.md).
Git repository: `https://github.com/Anish29801/orange-industries` (`public`).

## Goal, constraints, risks

- **Goal:** Replace the Luma starter with the complete **Orange Industries** corporate
  website (5 pages + custom 404, sticky navbar with icon-only theme toggle, enquiry
  popup + `POST /api/enquiry` via Resend, single CSS-3D Globe gallery, detailed 8-part
  footer, SEO files).
- **Constraints:** Next.js 16 App Router, React 19, TypeScript `strict`, Tailwind CSS v4,
  `Manrope`, `lucide-react`, `next/image`, `next/font`. No extra UI/animation libraries.
  No invented company facts (`TODO:` in `src/content/site.ts`).
- **Risks:**
  1. Missing Resend credentials locally/in CI — email send must return explicit error
     until env vars are set.
  2. Unsplash hotlinks/URLs — must verify HTTP 200 and exact industrial subject.
  3. Asset policy mismatch — `CLIENT.md` §8 says only logo and favicon are local, while
     `assets/` also contains `ceo_david_smith.png` and `logo_small_for_animation.png`.
  4. In-memory rate limiting on serverless deployments is best-effort per instance.
- **Success criteria:** All checkboxes in `CLIENT.md` §11 pass.

## Open questions (before Task 1)

1. **`assets/ceo_david_smith.png`:** Use this local portrait on `/about` ("message from
   David Smith") as an approved exception to `CLIENT.md` §8, or use a generic industrial
   Unsplash image instead?
2. **`assets/logo_small_for_animation.png`:** Use the gear mark from `logo_big.png` (or
   `logo_small_for_animation.png`) as the favicon / icon (`src/app/icon.png`), and
   should `logo_small_for_animation.png` be kept only in `assets/`?
3. **Unused starter dependencies:** OK to remove `three` (not needed for CSS-3D globe)
   and add `resend` + `zod`? (Keep `axios` or remove if using native `fetch`?)
4. **Placeholder content:** For unknown company fields (address, phone, email, hours,
   social URLs, exact product/service catalog, story), confirm using neutral industrial
   categories/services Copy with explicit `TODO:` markers for all factual/contact fields.

## Epic → Tasks → Subtasks → Validation → Commit

Branch strategy: create `feature/orange-industries-site` off `main` (commit docs baseline
to `main` or branch first). Commit after every completed task.

### Task 1: Foundation, branch, assets & config `[sequential]`
- Create `feature/orange-industries-site` branch.
- Trim `assets/logo_big.png` empty margins (`alpha>10` bbox `(42, 266, 1505, 781)`) →
  `public/logo.png`.
- Generate gear-mark favicon (`src/app/icon.png` / `src/app/favicon.ico`) from the gear
  emblem (crop left emblem of `logo_big.png` or use `logo_small_for_animation.png` per
  decision #2).
- Update `package.json` name (`orange-industries`), install `resend` (and `zod` if
  approved), remove unused `three` if approved.
- Update `.gitignore` to allow `!.env.example`; create `.env.example` with
  `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`, `NEXT_PUBLIC_SITE_URL`.
- Update `next.config.ts` with `images.remotePatterns` for `images.unsplash.com`.
- **Validate:** `npx tsc --noEmit`, inspect trimmed `public/logo.png` and favicon.
- **Commit:** `chore(setup): configure brand assets, env example, and next config`

### Task 2: Content & verified Unsplash media `[parallelizable with Task 3]`
- Source and HTTP-200-verify real industrial photos on `images.unsplash.com` (hero,
  about, Projects, services, contact, 404, plus 12 distinct globe cards — reuse only
  where tasteful, document every source page).
- Create `src/content/images.ts` with typed entries (`url`, `alt`, `sourcePage`,
  `width`/`height` or aspect ratio notes).
- Create `src/content/site.ts` with company metadata (Orange Industries, David Smith),
  navigation links (no Home), footer sections, neutral copy, and `TODO:` markers for
  all unknown factual fields, plus `isPlaceholder(value)` helper to hide `TODO:` links.
- **Validate:** automated script confirms every URL returns HTTP 200 and `image/*`.
- **Commit:** `feat(content): add site copy and verified industrial image catalog`

### Task 3: Design tokens, Manrope & anti-FOUC theme system `[parallelizable with Task 2]`
- Replace `src/app/globals.css` with Tailwind v4 `@theme inline` tokens matching
  `CLIENT.md` §3 (light & dark tokens, orange `#FD5200` / `#FD6101`, ink `#17171A`,
  surface `#FFFFFF`, soft `#FFF6F0`, dark page `#0F0F12`, dark card `#1A1A1F`, dark
  text `#F4F4F5`, focus rings, reduced motion, smooth scroll).
- Update `src/app/layout.tsx`: load `Manrope` only via `next/font/google`, add inline
  pre-paint script setting `data-theme` from `localStorage` or `prefers-color-scheme`,
  set `suppressHydrationWarning` on `<html>`, wire global metadata template & Open Graph.
- Update `src/components/theme/ThemeToggle.tsx`: icon-only Moon (light) / Sun (dark)
  button, descriptive `aria-label`, `aria-pressed`, zero visible text, visible on
  desktop & mobile outside the drawer.
- **Validate:** `npm run lint`, `npx tsc --noEmit`, confirm zero flash on dark reload.
- **Commit:** `feat(theme): implement brand tokens, Manrope font, and no-FOUC toggle`

### Task 4: Enquiry types, validation, rate limit & `POST /api/enquiry` `[parallelizable with Task 5]`
- Create `src/types/enquiry.ts` and shared validation schema/function (name*, email*,
  phone*, company, interestedIn, message*, honeypot).
- Create `src/utils/rateLimit.ts` (bounded in-memory sliding-window per IP, clean
  eviction, safe header parsing).
- Create `src/app/api/enquiry/route.ts`:
  - Parse & validate body; silently succeed or reject honeypot cleanly (wait — never
    leak internals; for honeypot return 200? Actually return 400 or generic ignored
    response without sending email — note explicitly in README so no false-positive real
    user sees fake success).
  - Rate-limit check (`429` with `Retry-After`).
  - Check `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`; if missing,
    return `503` with clear non-success JSON error.
  - Send email via `resend`; escape HTML fields; return `200` only when Resend returns
    no error and a message ID; return `502`/`500` otherwise.
- **Validate:** unit/integration test against missing env vars, invalid payload,
  honeypot, rate limit (`429`).
- **Commit:** `feat(api): add validated Resend enquiry endpoint with rate limiting`

### Task 5: Shell — Navbar, Footer & Enquiry modal provider `[parallelizable with Task 4]`
- Create `src/components/enquiry/EnquiryForm.tsx` (shared by popup and `/contact`,
  inline validation, honeypot field, sending/success/error states, only shows success on
  confirmed API success).
- Create `src/components/enquiry/EnquiryPopup.tsx` (modal dialog with focus trap,
  `aria-modal`, Esc/backdrop/X close, body scroll lock, focus restore, sessionStorage
  once-per-session 1.5 s auto-open skipped on `/contact` and 404).
- Create `src/components/enquiry/EnquiryProvider.tsx` (context allowing Navbar, CTA,
  Product cards, and Footer to open the popup and pre-select `Interested in`).
- Rebuild `src/components/layout/Navbar.tsx`: sticky, logo → `/`, active-page links
  (**About, Projects, Services, Contact** — NO "Home"), **Enquire** button, icon-only
  `ThemeToggle` visible on desktop and mobile outside drawer, accessible mobile drawer.
- Rebuild `src/components/layout/Footer.tsx`: 8 sections (CTA strip, logo on white
  panel + description, quick links, product categories, services, contact hiding `TODO:`
  links, social inline SVG icons hiding `TODO:`, bottom bar with © current year, owner
  David Smith, back-to-top button).
- **Validate:** `npm run lint`, `npx tsc --noEmit`.
- **Commit:** `feat(shell): add sticky navbar, 8-part footer, and enquiry popup`

### Task 6: 3D Product Globe component `[parallelizable with Task 7]`
- Fetch and review `src/components/gallery/3d/GlobeGallery.tsx` and
  `src/types/gallery.ts` from `https://github.com/Anish29801/3d_animations` at commit
  `0800dc0`.
- Adapt strictly per `CLIENT.md` §7:
  - Copy only `GalleryImage` type (`src/types/gallery.ts`) and `GlobeGallery.tsx`.
  - Brand orange & light/dark theme styling; remove demo captions.
  - Card click navigates to `/Projects` (no lightbox).
  - Imperative ref transform updates (no React re-render per frame).
  - `IntersectionObserver` + `visibilitychange` pause + `prefers-reduced-motion`.
  - `touch-action: pan-y` for mobile scrolling.
  - Populate with 12 verified industrial Unsplash images from `src/content/images.ts`.
- **Validate:** `npm run lint`, `npx tsc --noEmit`, inspect smoothness and scroll on
  mobile viewport (360px).
- **Commit:** `feat(globe): adapt CSS 3D product globe for Orange Industries`

### Task 7: Pages & SEO routes `[parallelizable: /about, /Projects, /services, /contact, not-found]`
- `src/app/page.tsx` (`/`): hero (priority/preloaded image + "Enquire now"), company
  intro, 3D Globe showcase, service highlights, CTA.
- `src/app/about/page.tsx`: story, mission, values, message from David Smith.
- `src/app/Projects/page.tsx`: product category cards with image, description, "Enquire"
  button (opens popup pre-selected to category).
- `src/app/services/page.tsx`: service cards + clean process timeline.
- `src/app/contact/page.tsx`: shared `EnquiryForm`, contact details (hiding `TODO:`
  links), map placeholder (`TODO:` until address is known), at least one image.
- `src/app/not-found.tsx`: custom 404 with logo (white panel in dark mode), image,
  short message, links to `/` and `/contact` (also marks context so popup doesn't
  auto-open).
- Unique `metadata` + Open Graph per page; `src/app/sitemap.ts`; `src/app/robots.ts`.
- **Validate:** `npm run lint`, `npx tsc --noEmit`, `npm run build`.
- **Commit:** `feat(pages): build all 5 routes, custom 404, sitemap, and robots`

### Task 8: Final QA, responsive/a11y verification & docs sync `[sequential]`
- Run `npm run lint`, `npx tsc --noEmit`, `npm run build`.
- Run Playwright/browser verification across **360, 768, 1024, 1440 px** in both light
  and dark modes: zero console errors, no broken images, no horizontal overflow,
  active nav state, no "Home" link, popup delay/session/focus-trap/scroll-lock/Esc/skip
  on `/contact` & 404, theme toggle persistence & no FOUC, 3D globe pause & touch.
- Check Lighthouse mobile targets (90+ Perf/A11y/BP/SEO) if CLI available, otherwise
  report clearly.
- Re-verify `POST /api/enquiry` (error state without keys; real test email once user
  provides Resend env vars).
- Update `README.md`, `TASKS.md`, `REPORT.md`, `ai_context/README.md` with exact
  verified results.
- **Commit:** `docs(report): record verification results and final TODOs`
