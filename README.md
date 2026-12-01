# MAKEND — Makary Yasser, front-end developer

Portfolio of **Makary Yasser** (brand **MAKEND**). A dark, quiet frame in ink and one lavender signal, where each project brings its own world: as you scroll Selected work, the section takes on each site's own palette. The one signature motion is the bracket from the MAKEND mark. Two lilac strokes slide apart to reveal content, the way an element renders between its tags.

Built with Next.js 16, GSAP and Framer Motion, and tuned to stay smooth on a mid-range phone.

![Home on desktop, 1440×900](screenshots/desktop.png)

| Home on a phone (iPhone 13) | Case study (Kōdo Coffee) |
|---|---|
| <img src="screenshots/mobile.png" alt="Home on an iPhone 13" width="320" /> | ![Kōdo Coffee case study hero](screenshots/case.png) |

## Selected work

**MCC** and **Farsha Mountain Lounge** are real client work. The other five are **self-initiated concept sites** with fictional brands (INDEX is a portfolio template with a placeholder identity).

| # | Project | Type | What it is | Live | Source |
|---|---|---|---|---|---|
| 01 | MCC | Client | The website of Modern Construction Company, with a project portfolio run from Sanity | [mcc-egy.com](https://mcc-egy.com/) | [GitHub](https://github.com/makarydev19/MCC) |
| 02 | Farsha Mountain Lounge | Client | A bilingual (EN + Arabic) site for a cliffside lounge and beach in Sharm El-Sheikh that switches between Day and Night with the clock | [farsha-mountain-lounge.vercel.app](https://farsha-mountain-lounge.vercel.app) | [GitHub](https://github.com/makarydev19/Farsha-Mountain-Lounge) |
| 03 | Kōdo Coffee | Concept | A product story for a roastery that runs on a heartbeat | [kodo-coffee.vercel.app](https://kodo-coffee.vercel.app) | [GitHub](https://github.com/makarydev19/kodo-coffee) |
| 04 | Lumen Atelier | Concept | A slow, light-filled site for an architecture studio | [lumen-atelier-nu-nine.vercel.app](https://lumen-atelier-nu-nine.vercel.app) | [GitHub](https://github.com/makarydev19/lumen-atelier) |
| 05 | NOCTURNE | Concept | A loud, kinetic festival site that reacts to you | [nocturne-festival.vercel.app](https://nocturne-festival.vercel.app) | [GitHub](https://github.com/makarydev19/nocturne-festival) |
| 06 | VANTA | Concept | A launch site for an electric hypercar, built entirely in SVG | [vanta-ev.vercel.app](https://vanta-ev.vercel.app) | [GitHub](https://github.com/makarydev19/vanta-ev) |
| 07 | INDEX | Concept | A typographic developer-portfolio template with curtain page transitions | [index-portfolio-theta.vercel.app](https://index-portfolio-theta.vercel.app) | [GitHub](https://github.com/makarydev19/index-portfolio) |

Each project has a statically generated case study at `/work/<slug>`.

## Stack

- **Next.js 16** (App Router, Turbopack, every route statically prerendered), **React 19**, **TypeScript** (strict)
- **Tailwind CSS 4**: tokens live in a `@theme` block in `src/app/globals.css`
- **GSAP 3** with ScrollTrigger, SplitText and `@gsap/react`: scroll and intro choreography
- **Framer Motion** (`motion/react`, via `LazyMotion`): menu, cursor states, form state changes, nav dot
- **Lenis**: smooth wheel scrolling, on fine pointers only
- `next/font` (Archivo, Geist, Geist Mono) and `next/image` (AVIF/WebP)

## Structure

```
scripts/prepare-media.mjs   one-off sharp pipeline: screenshots → WebP, logo trim, favicons, blur data
scripts/source/             original logo + portrait PNGs used by the script; farsha/ holds Farsha's hero captures
public/brand/               trimmed logos, portrait.webp
public/projects/<slug>/     desktop.webp, mobile.webp (+ mobile-2.webp), full.webp | gallery images
src/
  app/                      layout (head boot script, fonts, metadata), template (page enter),
                            page, work/[slug], not-found, opengraph-image, icons
  animations/               gsap.ts (plugin setup), MotionRoot, SmoothScroll (Lenis),
                            TransitionLayer / PageEnter / TransitionLink, Preloader, Cursor,
                            useMagnetic, one hook per section (useHeroIntro, useWork, …), islands.tsx
  components/
    layout/                 SiteHeader, MobileMenu, SiteFooter, SkipLink, Logo, PreloaderShell
    sections/               Hero, About, Work, WorkItem, Toolkit, Services, Contact
    case/                   CaseStudy, CaseHero, CaseSection, ScrollThrough, CaseParts
    media/                  ProjectMedia, BrowserFrame, PhoneFrame
    ui/                     Button, SectionLabel, OutlineHeading, Bracket, Marquee, ContactForm, CopyEmail, Chip, ExternalLink
    icons/                  tech.tsx (monochrome tech glyphs), arrows.tsx
  content/                  site.ts (all copy, links, media), types.ts, blur.json (generated)
  lib/                      motion.ts (easing/duration tokens, media queries), cn.ts, text.tsx
```

Sections are Server Components that render their final, fully visible state. Each one drops in a tiny client "motion island" that runs its GSAP hook inside a single `gsap.matchMedia()` context with `desktop`, `mobile` and `reduce` branches.

## Getting started

Requires Node 22+.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (all routes static)
npm start            # serve the build
npm run lint
npm run typecheck
```

Set `NEXT_PUBLIC_SITE_URL` (for example `https://makend.dev`) in production so canonical and Open Graph URLs are absolute. On Vercel, the production URL is picked up automatically if the variable is unset.

### Regenerating media

The concept-site screenshots come from their repositories (`<SCREENSHOTS_DIR>/0X-<slug>/screenshots/`). The PNG sources are not committed. The MCC captures are read straight from the v1 commit's `public/assets/mccWeb*.png` (pinned in the script) and padded to 16:10. There is no MCC phone capture, so MCC has no phone frame or "On mobile" section.

Farsha's gallery images come from its repository's `screenshots/` folder (`FARSHA_SCREENSHOTS`, default `/home/user/farsha-mountain-lounge/screenshots`). Its hero captures (desktop night, phone night, and the Arabic site in Day mode as a second phone) were re-shot after the site moved to a frameless hero logo, so they are committed in `scripts/source/farsha/`. They were taken from a production build with reduced motion on, so the hero shows its poster frame instead of a random video frame: desktop at 1440×900 @2x, phones at 390×844 @2x, with `localStorage['farsha-mode']` set to `night` or `day`.

```bash
SCREENSHOTS_DIR=/path/to/portfolio npm run media
ONLY=farsha-mountain-lounge npm run media   # one project only; merges into blur.json, skips brand/favicons
```

The script writes the WebP files to `public/projects/`, trims the logos into `public/brand/`, renders `src/app/icon.png` and `apple-icon.png`, and stores image sizes plus 16×10 blur placeholders in `src/content/blur.json`.

## Editing content (`src/content/site.ts`)

All copy, links and images live in one typed file.

- **`site.person`**: name, tagline, intro and portrait. `location` and `availability` are `null` by default, and the UI hides anything that is `null`. Setting `location` adds a "Based in" cell to the hero. Setting `availability` changes the contact label to "Open to projects & roles".
- **`site.social.linkedin`**: `null` hides the LinkedIn link everywhere. Paste a URL to show it.
- **`site.hero`, `about`, `work`, `toolkit`, `services`, `contact`**: section copy. The contact form posts to `contact.formEndpoint` (Formspree).
- **`projects`**: one entry per case study, with type (`Concept project` or `Client project`), role, summary, intro, challenge, approach, highlights (exactly four) and their label, stack, palette (used for the colour shift and the case hero band) and links. `year`, `mobileNote`, `media.mobile` and `media.mobileSecondary` (a second phone in "On mobile", used for Farsha's Arabic site) are optional; the UI hides them when missing. A gallery with an odd number of images shows the first one wide. Media sizes are read from `blur.json`, so after adding a project, add its screenshots to the media script and run it again.

Types live in `src/content/types.ts`. TypeScript flags anything missing.

## Accessibility

- Landmarks, one `h1` per page, sections labelled by their headings, a skip link, and visible lilac focus rings (lilac-ink on the paper panel).
- The mobile menu is a native `<button>` toggled on click only. The dialog is portalled to `<body>`, traps focus, closes on Esc, a link tap or a route change, makes the page behind it `inert`, and returns focus to the trigger. It was tap-tested 10 out of 10 times on the iPhone 13 and Pixel 7 profiles.
- **Reduced motion:** no Lenis, preloader, pins, scrubs, splits, marquee motion or cursor. Content renders in its final state, and only short fades remain.
- **No JavaScript:** everything is visible. The intro gate is a class set by an inline script, with a CSS fail-safe, and the contact form falls back to a native POST.
- Form fields have visible labels and blur-first validation, errors linked with `aria-describedby`, and live regions for the copy and send states.
- External links open in a new tab and announce it to screen readers. The Japanese word 鼓動 is marked `lang="ja"`, and Arabic phrases in case-study copy are marked `lang="ar" dir="rtl"`.

## Performance

- Touch devices keep **native scroll**. There are no pins below 1024px, no per-word or per-character scrubs on mobile, and animations use `transform`, `opacity` and one-shot `clip-path` only. There are no grain, blur, backdrop-filter or blend-mode layers. ScrollTrigger runs with `ignoreMobileResize`.
- The hero LCP is text and is never fully hidden. Images reserve their aspect ratio and use blur placeholders and correct `sizes`. Below-the-fold work images are lazy. The scroll-through captures are pre-optimised and served `unoptimized`.
- The cursor loads with `next/dynamic` only on fine pointers. Motion uses `LazyMotion`.

## QA (production build, Playwright + Chromium)

- Checked at 1440×900, 1024×768, iPhone 13, Pixel 7, iPhone SE and iPhone 13 landscape on every route: no console errors or hydration warnings (also under `next dev`), no horizontal overflow, nothing left invisible after scrolling, CLS ≤ 0.004.
- Mobile menu tap test: 10/10 on iPhone 13, Pixel 7 and iPhone SE, including taps during the preloader, during the header show animation, on case pages, after client navigation and back/forward. Case page → menu link lands on `/#work` with the header visible.
- Reduced motion and JavaScript off: all content is visible on every route. Without JS the form posts natively to Formspree.
- Contact form (Formspree mocked): field errors, success with focus on the confirmation, and error states for a 400 response and for offline.
- CPU 4× throttle, continuous scroll: case pages hold 60 fps with no long tasks. The home page holds 58–59 fps, with one 50–70 ms task each time the Work colours switch between projects.

## Owner TODOs

- **LinkedIn:** set `site.social.linkedin` in `src/content/site.ts`.
- **Portrait:** the only portrait is 432×432. Drop a portrait of 1000px or larger into `scripts/source/pp.png` and run `npm run media` to allow a larger treatment.
- **Logo:** an SVG version of the MAKEND wordmark would be sharper than the trimmed PNG.
- **Production URL:** set `NEXT_PUBLIC_SITE_URL`.
- **Lighthouse:** record the measured scores on the deployed URL here.
- **MCC:** confirm the year (it is `null`, so it is hidden) and that you are happy to show the source link for a client project. A phone screenshot (`mobile.png`) would add the phone frame and the "On mobile" section.
- **Farsha Mountain Lounge:** the year is `null` (hidden). Confirm it if you want it shown.
- **INDEX:** its screenshots show the template's placeholder identity ("Your Name", "Lisbon", "Available Q1 2027"). The case study says it is a placeholder, but you may prefer screenshots with your own name.

---

Designed and built by Makary Yasser · © 2026
