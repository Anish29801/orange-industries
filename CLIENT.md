# client.md: Orange Industries website

Build the complete website described here. Where something is not specified, choose the simplest option and note it in `README.md`.

## 1. Client
- **Owner:** David Smith
- **Company:** Orange Industries
- **Logo:** `logo_big.png` (1536×1024 RGBA, transparent, wide empty margins)
- **Goal:** present the company and collect enquiries

**Do not invent facts.** No made-up address, phone, email, founding year, statistics, certifications, clients or testimonials. Keep all copy and company data in `src/content/site.ts`, with unknown values marked `TODO:`. Hide any contact link or social icon whose value is still `TODO:`.

## 2. Stack
- Next.js 16, App Router, TypeScript (strict)
- Tailwind CSS 4
- `lucide-react` for icons (it has no brand logos; use inline SVG for social icons)
- `next/image` and `next/font`
- No other UI or animation libraries

## 3. Design
- Primary orange `#FD5200`, secondary `#FD6101`, ink `#17171A`, surface `#FFFFFF`, soft background `#FFF6F0`
- Clean, industrial, plenty of white space. Light and dark themes (see below).
- Orange buttons use large bold labels. Body text is ink, never small orange text.
- Font: Manrope
- Trim the logo's empty margins and save it as `public/logo.png`. In the dark footer, place it on a white panel.
- **Theme toggle:** one icon-only button in the navbar, visible on desktop and mobile without opening the drawer. Show a moon in light mode and a sun in dark mode. **No visible text**, but give it an `aria-label`.
- Default to the device setting, remember the choice in `localStorage`, and apply it before first paint so there is no flash.
- Dark colours: page `#0F0F12`, cards `#1A1A1F`, text `#F4F4F5`; keep the orange. Theme every page, the popup, forms, footer, globe and 404. Keep the logo on a white panel in dark mode.
- Mobile first: check 360, 768, 1024 and 1440 px.

## 4. Pages
| # | Route | Content |
|---|---|---|
| 1 | `/` | Hero with image and "Enquire now", company intro, 3D globe showcase, service highlights, call to action |
| 2 | `/about` | Story, mission, values, message from David Smith |
| 3 | `/products` | Product category cards, each with image, description and "Enquire" |
| 4 | `/services` | Service cards and a simple process timeline |
| 5 | `/contact` | Enquiry form, contact details, map area (`TODO:` until the address is known) |
| 6 | `not-found.tsx` | Custom 404: logo, image, short message, buttons to `/` and `/contact` |

## 5. Navbar
- Links: **About, Products, Services, Contact**, plus an **Enquire** button that opens the popup.
- **No "Home" link**, on desktop or mobile. The logo links to `/`.
- Sticky, with an active-page state and an accessible mobile drawer.

## 6. Enquiry popup
- Opens about 1.5 s after the visitor first lands, on whichever page they arrive at.
- Shows once per browser session (`sessionStorage`). Does not auto-open on `/contact` or the 404.
- Fields: Name*, Email*, Phone*, Company, Interested in (select), Message*.
- Close button, Esc and backdrop click close it. Trap focus, lock page scroll and restore focus on close.
- Use one `EnquiryForm` component for the popup and `/contact`.
- Validate on client and server. Add a honeypot field and basic rate limiting.
- Submit to `POST /api/enquiry`, which emails the enquiry with Resend using `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL` and `ENQUIRY_FROM_EMAIL`. Add `.env.example`.
- Show sending, success and error states. **Never show success if the email was not sent**, including when the variables are missing.

## 7. 3D animation (exactly one)
- Source: https://github.com/Anish29801/3d_animations (reviewed at commit `0800dc0`)
- Use only **3D Product Globe**: `src/components/gallery/3d/GlobeGallery.tsx`, plus the `GalleryImage` type from `src/types/gallery.ts`.
- Do not copy the other galleries, sidebar, the repository's theme toggle or demo data. The globe uses CSS 3D transforms, so `three` and `framer-motion` are not needed.
- Place it on `/`, filled with 12 industrial images.
- Adapt it:
  - Restyle to the brand colours; support both themes and remove the demo caption.
  - Clicking a card goes to `/products` (no lightbox).
  - Update transforms through refs rather than re-rendering React on every frame.
  - Pause when off screen or the tab is hidden; keep the reduced-motion check.
  - Add `touch-action: pan-y` so phones can still scroll the page.

## 8. Images
- Every content image loads from the `images.unsplash.com` CDN. Only the logo and favicon are local.
- Pick real industrial photos (factory, machinery, warehouse, engineering, workers with safety gear). The repository's `cdn.dummyjson.com` cosmetics images must not be used.
- **Do not guess image URLs.** Open each one and confirm it returns HTTP 200 and shows the intended subject.
- List all URLs, alt text and source pages in `src/content/images.ts`.
- Add the host to `images.remotePatterns` in `next.config.ts`.
- Use `next/image` with correct `sizes`, fixed aspect ratios and meaningful alt text. Preload only the hero.
- Every page, including the 404, has at least one image.

## 9. Footer (detailed, on every page)
1. Call-to-action strip with "Enquire now"
2. Logo and short company description
3. Quick links (the four navbar pages)
4. Product categories
5. Services
6. Contact: address, phone, email, business hours
7. Social links
8. Bottom bar: © current year Orange Industries, owner David Smith, back-to-top button

## 10. Quality and SEO
- Unique title, description and Open Graph data per page; `sitemap.ts`, `robots.ts`, favicon from the gear mark
- Semantic HTML, keyboard support, visible focus, WCAG AA contrast
- Lighthouse targets on mobile: 90+ for performance, accessibility, best practices and SEO

## 11. Done when
- [ ] `npm run lint`, `npx tsc --noEmit` and `npm run build` pass
- [ ] Five pages work and an unknown URL shows the custom 404
- [ ] No "Home" link in the navbar
- [ ] Popup behaves as in section 6 and a test enquiry arrives by email
- [ ] Sun/moon toggle has no visible text, both themes are readable and the choice survives a reload
- [ ] Exactly one 3D animation, smooth on a phone
- [ ] No broken images and no console errors
- [ ] `README.md` explains setup, environment variables and lists every remaining `TODO:`