# MAKEND v2 · Design Spec

> Portfolio of **Makary Yasser** (brand: **MAKEND**). This file is the single source of truth for the CODE, ANIMATION and QA agents. Every decision here is final. Where a value is given, use that value. Where something is missing, follow the nearest rule in this file. Do not invent new colours, fonts, easings or personal facts.
>
> Stack: **Next.js 16** (App Router, Turbopack, static prerender) · **TypeScript strict** · **Tailwind CSS 4** · **GSAP 3** (ScrollTrigger, SplitText, `@gsap/react`) · **Framer Motion** (`motion/react`) · **Lenis**. Use npm and Node 22. Pin versions to the sibling sites (`/home/user/portfolio/01-lumen-atelier/package.json`): `next@16.x`, `react@19.x`, `gsap@^3.15`, `@gsap/react@^2.1`, `lenis@^1.3`, `motion@^14`.
>
> **Non-negotiable.** The site must feel smooth on a real mid-range phone. Every scroll animation in §5 has an explicit MOBILE variant, and the MOBILE variant wins whenever it conflicts with anything else. See §5.0 for the mobile rules.

---

## 0. What exists today (audit of v1)

Read this before deleting anything.

| Area | v1 state | v2 decision |
|---|---|---|
| Identity | Wordmark **MAKEND** with a `< >` bracket diamond. `public/logo.png` is white for dark backgrounds and `public/myLogo.png` is black. Both are 500×500 with large transparent padding. Favicon is `/logo.png`. `<title>` is `MakEnd`. | Keep the wordmark. Trim the padding (§4.3). The bracket becomes the motion motif for the whole site. |
| Name | "MAKARY YASSER" (Footer), "Makary" (Hero) | Use **Makary Yasser** everywhere. |
| Photo | `public/pp.png`, a real 432×432 headshot (smiling, dark curly hair, suit, inside a white circle with a grey brush stroke). `public/Makary_Yasser_A_photo-realistic_…removebg-preview.png` is a 500×500 AI render of a hooded figure from behind. It is not referenced anywhere. | Use **pp.png** only. Delete the AI render. |
| Hero copy | H1 "Transforming Concepts into Seamless User Experiences." / H2 "Hi, I'm Makary a Next.js developer building seamless, responsive, and creative websites." | Keep both (comma fix only, §3). |
| Bio | `SkillsSection.tsx`: "I'm a frontend web developer specializing in building fast, responsive, and modern websites using Next.js, React, Tailwind CSS, and TypeScript..." (it is titled "About Me" but lives in Skills). `AboutSection.tsx` is empty. | Becomes the About section, lightly edited (§3). |
| Skills | Icons in `SkillsSection`: Next.js, Sanity, TypeScript, React, Tailwind CSS, JavaScript. `data.tsx > Icons`: nextjs, react, html, css, js (its SVG is actually the Node.js logo), ts, tailwind. | Toolkit = the union (HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Sanity), plus GSAP, Framer Motion and Lenis. Those three are proven by the four shipped projects. Do **not** list Node.js. |
| Services | `data.tsx > services`, 5 items | Keep all 5, verbatim titles (§3.2.5). |
| Projects | MCC, Patron Travel, Farsha (client work, `public/assets/*`) | **Removed** (the owner's decision). Replaced by the 4 new sites. |
| Contact | `ContactSection` + `ui/Form.tsx`: POST JSON to **Formspree `https://formspree.io/f/mrbqvdzj`** with fields `name, email, phone, message`. All four are required. Feedback goes through `react-hot-toast`. Click-to-copy on `makarydev19@gmail.com`. A Lottie animation decorates it. | Keep the Formspree endpoint and the copy-email behaviour. Make phone optional. Replace toasts with inline status. Drop Lottie. |
| Footer | Emails `makarydev19@gmail.com`, `makaryasser23@gmail.com`, phone `+201555944812`. **Bug:** the GitHub, LinkedIn and Instagram links all point to `https://www.instagram.com/makarryyy/?__pwa=1`. | GitHub → `https://github.com/makarydev19` (proven by the project repos). Instagram → `https://www.instagram.com/makarryyy/`. LinkedIn: **the URL is unknown**, so set `null` and hide the link until the owner supplies it. |
| Tech debt | `Heading.tsx`/`Reveal.tsx`/`SkillsSection.tsx` import `framer-motion`, which is not a dependency. `types/item.ts` is warehouse-app leftovers. `Button.tsx` is empty. `Header` is unused. `data.tsx` holds 200 lines of inline SVG. Font is `Lilita_One` plus a missing local Poppins file. | Clean rebuild (§6.4). |

Not stated anywhere in the repo, so **do not claim**: city or country, years of experience, employer, education, LinkedIn URL, availability status. The content file has optional fields for these (`location`, `availability`). They default to `null`, and the UI hides anything that is `null`.

---

## 1. Concept, audience, tone

### 1.1 Concept: "Between the brackets"

The MAKEND mark opens with a `<` and closes with a `>`. In code, everything that matters sits between the brackets, and v2 makes that literal. **The site is a dark, quiet frame (ink and one lavender signal), and each project brings its own world into it.**

- **The bracket gesture** is the only signature motion, used consistently. Two lavender bracket strokes slide apart to reveal content: the preloader, the hero name, each project screenshot, and page transitions. Content always opens from the centre outward, like an element being rendered between its tags.
- **The chameleon frame.** The site chrome stays ink and lavender. As each project scrolls into focus in Selected Work, the section's background crossfades to that project's own palette (bone for Lumen, espresso for Kōdo, void for NOCTURNE, graphite for VANTA). The portfolio stays neutral and the work carries the colour. This is a cheap colour tween, so it runs at full quality on phones.
- **Continuity with v1.** v1's dark background (`#0C0C0C`), its lavender primary (`#CBACF9`), its light contact panel (`#F4F1FF`) and its outline-to-fill section headings are the owner's established identity. v2 keeps all four and rebuilds them with more precision.

**Mood words:** precise, nocturnal, crafted, confident, unhurried.

### 1.2 Audience

1. **Recruiters and hiring managers** spend 30–60 s, mostly on a phone. In the first viewport they need the name, the role ("Front-end developer"), the stack, a way to see the work and a way to make contact. Contact must be one tap away (header "Let's talk").
2. **Studios and agencies** judge craft. They will hover, resize, open the case studies, check reduced motion and test on a phone. The case studies must explain *how* (techniques, mobile strategy) and not only *what*.
3. **Direct clients** (small businesses) want to know what he builds for them (Services), whether it looks premium (Work) and how to reach him (form, email, phone).

### 1.3 Tone of voice

First person, plain and confident. Short sentences. Concrete technique words ("scrubbed", "pinned", "60fps", "clip-path") instead of hype. No "passionate", "ninja", "pixel-perfect" and no exclamation marks. Headings are sentence case. Mono labels are UPPERCASE. Use American English (v1 does).

**Copy provenance markers used below:**
- **[QUOTE]** the owner's words, verbatim from v1.
- **[EDIT]** the owner's words, lightly edited (grammar or tightening). The original is shown.
- **[NEW]** new copy, written from facts in the repo or the project READMEs only.

The four projects are **self-initiated concept sites** with fictional brands. Say so clearly on every card and case study (label `CONCEPT PROJECT`). Recruiters respect honesty and will penalise implied fake clients.

---

## 2. Design tokens

All tokens go in `src/app/globals.css` as CSS custom properties inside a Tailwind v4 `@theme` block, so utilities such as `bg-ink`, `text-bone`, `font-display` and `ease-out-expo` are generated. Mirror the motion tokens in `src/lib/motion.ts` (§2.6).

### 2.1 Colour (60 / 30 / 10)

| Token | Hex | Role | Share |
|---|---|---|---|
| `--color-ink` | `#0B0B0D` | Page background (evolves v1 `#0C0C0C`) | **60%** |
| `--color-ink-2` | `#141418` | Raised surfaces: cards, menu panel, inputs on dark, browser-frame chrome | (in 60) |
| `--color-line` | `#26262C` | 1px hairlines and dividers on ink. Decorative only, never text. | (in 60) |
| `--color-bone` | `#EDEAF2` | Primary text on ink, outlined display strokes | **30%** |
| `--color-mute` | `#A19EAB` | Secondary text and mono meta on ink and ink-2 | (in 30) |
| `--color-lilac` | `#CBACF9` | **The signal** (v1 primary): brackets, focus ring, active nav, cursor disc, primary CTA fill, key words, preloader | **10%** |
| `--color-paper` | `#F4F1FF` | Light contact panel (v1 lightmode) | section |
| `--color-paper-2` | `#E8E3F5` | Inputs and hover rows on paper | section |
| `--color-ink-mute` | `#5A5566` | Secondary text on paper | — |
| `--color-lilac-ink` | `#5B36B0` | Lavender as **text or links on paper** (lilac itself fails on paper) | — |
| `--color-error` | `#FF6A5C` on ink / `#B3261E` on paper | Form errors only | — |

**Contrast (WCAG 2.1, computed):**

| Pair | Ratio | Use |
|---|---|---|
| bone `#EDEAF2` on ink `#0B0B0D` | 16.5:1 | body / headings ✔ AAA |
| bone on ink-2 `#141418` | 15.4:1 | ✔ AAA |
| mute `#A19EAB` on ink | 7.5:1 | meta, body-s ✔ AAA |
| mute on ink-2 | 7.0:1 | ✔ AAA |
| lilac `#CBACF9` on ink | 10.1:1 | links, key words ✔ AAA |
| ink on lilac (CTA label) | 10.1:1 | ✔ AAA |
| ink on paper `#F4F1FF` | 17.7:1 | ✔ AAA |
| ink-mute `#5A5566` on paper | 6.5:1 | ✔ AA |
| ink-mute on paper-2 | 5.7:1 | ✔ AA |
| lilac-ink `#5B36B0` on paper | 7.3:1 | ✔ AAA |
| lilac on paper | 1.75:1 | ✘ **never** use as text on paper |
| error `#FF6A5C` on ink | 7.0:1 | ✔ |

Lilac is never a large background except the primary CTA, the cursor disc (72px), the preloader brackets and the page-transition panel.

**Project palettes.** These are used only by the Work section colour shift, the case-study hero band and the palette strips. Every value comes from that site's own DESIGN.md.

| slug | `bg` | `fg` | `muted` | `accent` | `accentText` (small text on `bg`) | fg/bg | muted/bg | accentText/bg |
|---|---|---|---|---|---|---|---|---|
| `lumen-atelier` | `#F3EEE6` bone | `#1C1A18` ink | `#5C564E` | `#B4532F` terra | `#9A4426` | 15.0 | 6.3 | 5.6 |
| `kodo-coffee` | `#22130B` espresso | `#F4EBDC` cream | `#CDBBA4` | `#FF5B1A` orange | `#FF5B1A` | 15.2 | 9.6 | 5.8 |
| `nocturne-festival` | `#07070A` void | `#EDEBF2` bone | `#8A8798` | `#C6FF1A` lime | `#C6FF1A` | 17.0 | 5.8 | 16.6 |
| `vanta-ev` | `#08090B` void | `#EEF1F5` white | `#8B93A0` | `#5CE1FF` cyan | `#5CE1FF` | 17.6 | 6.4 | 12.8 |

Secondary swatches for palette strips only: Lumen `#E7DFD2` linen. Kōdo `#E6C79C` crema. NOCTURNE `#7B3BFF` ultraviolet (graphic only, 3.75:1, never text). VANTA `#171A1F` panel.

### 2.2 Typography

Load with `next/font/google` in `src/app/fonts.ts`:

```ts
import { Archivo, Geist, Geist_Mono } from "next/font/google";
export const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display", display: "swap" }); // variable wght 100–900 + wdth 62–125
export const body    = Geist({ subsets: ["latin"], variable: "--font-body", display: "swap" });                      // variable
export const mono    = Geist_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap", preload: false });
```

- **Archivo** (display). Expanded caps (`font-stretch: 125%`, weight 700) echo the wide, engineered MAKEND letterforms. Use it for the hero name, section titles and project titles. Use normal width (`100%`, weight 600) for h2/h3 in sentence case.
- **Geist** (body) for paragraphs, buttons and nav. Weights 400 and 500.
- **Geist Mono** for labels, indices, meta and numbers. Always UPPERCASE with `font-variant-numeric: tabular-nums`.

**Fluid scale** (checked at 390 and 1440):

| Token | clamp() | ≈390 | ≈1440 | Font / weight / stretch | LH | Tracking |
|---|---|---|---|---|---|---|
| `--text-mega` | `clamp(3rem, 0.9rem + 8.6vw, 9.5rem)` | 48 | 138 | display 700 / 125% / UPPER | 0.86 | -0.03em |
| `--text-display` | `clamp(2.5rem, 1rem + 6vw, 7rem)` | 40 | 102 | display 700 / 125% / UPPER | 0.9 | -0.025em |
| `--text-h1` | `clamp(2rem, 1.2rem + 3.2vw, 4.25rem)` | 32 | 62 | display 600 / 100% | 1.0 | -0.025em |
| `--text-h2` | `clamp(1.625rem, 1.2rem + 1.8vw, 3rem)` | 26 | 44 | display 600 / 100% | 1.05 | -0.02em |
| `--text-h3` | `clamp(1.25rem, 1.1rem + 0.6vw, 1.75rem)` | 20 | 26 | display 600 / 100% | 1.2 | -0.01em |
| `--text-lead` | `clamp(1.375rem, 1rem + 1.6vw, 2.5rem)` | 22 | 38 | body 400 | 1.25 | -0.015em |
| `--text-body-l` | `clamp(1.0625rem, 1rem + 0.3vw, 1.25rem)` | 17 | 20 | body 400 | 1.5 | -0.005em |
| `--text-body` | `1rem` | 16 | 16 | body 400 | 1.6 | 0 |
| `--text-mono` | `0.8125rem` | 13 | 13 | mono 400 UPPER | 1.4 | 0.06em |
| `--text-mono-s` | `0.75rem` | 12 | 12 | mono 400 UPPER | 1.4 | 0.08em |

Rules: paragraphs max `62ch` with `text-wrap: pretty`. Headings use `text-wrap: balance`. The minimum body size on mobile is 16px (this also stops iOS zooming on inputs). Never set display sizes in mono. The longest mega word is "SERVICES" or "YASSER". At 390 the mega size of 48px × 125% stretch fits 6–7 characters per line within 350px, which is why the hero name breaks onto two lines.

### 2.3 Spacing (4px base)

`--space-1 4` · `2 8` · `3 12` · `4 16` · `5 20` · `6 24` · `8 32` · `10 40` · `12 48` · `16 64` · `20 80` · `24 96` · `32 128` · `40 160`

- Section padding: `--section-y: clamp(80px, 3rem + 7vw, 176px)`.
- Mono label to heading: 24px desktop / 16px mobile.
- Heading to body: 32px desktop / 20px mobile.
- Touch targets ≥ 44×44px everywhere, and the mobile menu button is 48×48px.

### 2.4 Grid

| Breakpoint | Range | Cols | Gutter | Margin | Max content |
|---|---|---|---|---|---|
| base | 0–767 | 4 | 16 | 20 | 100% |
| `md` | 768–1023 | 8 | 20 | 32 | 100% |
| `lg` | 1024–1439 | 12 | 24 | 40 | 100% |
| `xl` | ≥1440 | 12 | 24 | 48 | 1600px, centred |

Utility `.grid-site { display:grid; grid-template-columns:repeat(var(--cols),minmax(0,1fr)); column-gap:var(--gutter); padding-inline:var(--margin); max-width:calc(1600px + 2*var(--margin)); margin-inline:auto }`. At 1440 that gives 12 columns of ≈93px with 24px gutters. Full-bleed elements (hero name, work frames on mobile, the footer wordmark) break out to `100vw` minus margins. Set `overflow-x: clip` on `<body>` (`clip`, not `hidden`, so `position: sticky` keeps working).

### 2.5 Radii, borders, elevation

- `--radius-s: 8px` for inputs and small cards.
- `--radius-m: 16px` for browser frames, project media and the menu panel (v1 used rounded-3xl, so this softens it rather than dropping it).
- `--radius-pill: 999px` for buttons, chips and the cursor disc.
- Borders are 1px `--color-line` on ink and 1px `rgba(11,11,13,.14)` on paper.
- No drop shadows on ink. Depth comes from overlap, scale and colour. Exception: browser frames on paper sections get `0 30px 60px -30px rgba(11,11,13,.35)`.
- **No fixed grain, no `backdrop-filter`, no `mix-blend-mode` anywhere.** This is a direct lesson from user feedback on our other sites. The header uses a solid `rgba(11,11,13,.92)`.

### 2.6 Motion tokens

| Token | cubic-bezier | GSAP | Use |
|---|---|---|---|
| `--ease-out-expo` | `0.16, 1, 0.3, 1` | `expo.out` | Reveals, text rising, bracket opening |
| `--ease-in-out-quart` | `0.76, 0, 0.24, 1` | `power4.inOut` | Page transition, menu panel, preloader exit |
| `--ease-out-quart` | `0.25, 1, 0.5, 1` | `power3.out` | Small UI: underline, opacity, colour shift |
| `--ease-in-quart` | `0.5, 0, 0.75, 0` | `power3.in` | Exits of small elements |
| spring | `{ stiffness: 260, damping: 26, mass: 0.6 }` (Motion) | `elastic.out(1,0.5)` | Magnetic release, menu link press |

| Duration | ms | Use |
|---|---|---|
| `--dur-xs` | 150 | Hover colour, focus |
| `--dur-s` | 300 | Underline, icon rotate, small fades |
| `--dur-m` | 600 | Background colour shift, chip reveals, card hover |
| `--dur-l` | 900 | Line reveals, bracket open, media clip reveal |
| `--dur-xl` | 1200 | Hero name reveal (desktop only) |

Staggers: `lines 0.08s`, `words 0.03s`, `items 0.07s`. **Mobile:** multiply every duration by **0.75**, cap staggers at 0.06s, and limit any staggered group to 6 animated targets (the rest appear with the last one).

`src/lib/motion.ts` exports `EASE` (CSS strings and GSAP names), `DUR` (seconds), `STAGGER` and `MQ`:

```ts
export const MQ = {
  desktop: "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  mobile:  "(max-width: 1023px), (pointer: coarse)",          // and no-preference, checked separately
  reduce:  "(prefers-reduced-motion: reduce)",
};
```

---

## 3. Sitemap, chrome, layouts and copy

```
/                     Home: Hero · About · Selected work (4) · Toolkit · Services · Contact
/work/lumen-atelier   Case study 01
/work/kodo-coffee     Case study 02
/work/nocturne-festival  Case study 03
/work/vanta-ev        Case study 04
/not-found            404
```

There is no separate `/work` index page. Four projects fit on the home page, and the header "Work" link scrolls to `#work`. Case pages are statically generated with `generateStaticParams` from `site.projects`.

Each section `id` is also its nav anchor: `#top`, `#about`, `#work`, `#toolkit`, `#services`, `#contact`.

### 3.1 Global chrome

#### Skip link
`Skip to content` → `#main`. Visually hidden until focused, then shown as a lilac pill at top-left.

#### Header (`<SiteHeader>`)

- **1440:** fixed, 72px tall, `.grid-site`.
  - Col 1–3: logo (trimmed `makend-light.png`, rendered 20px tall ≈ 118px wide, `alt="MAKEND, home"`, links to `/`).
  - Col 5–9: nav centred, Geist 15/500: `Work` `About` `Services` `Contact`. The active section shows a 4px lilac dot under it.
  - Col 10–12, right-aligned: mono `MAKARY YASSER — FRONT-END` in mute (hidden <1200px), then a pill CTA `Let's talk` (lilac fill, ink text, 44px tall, 20px padding, magnetic).
- **390:** fixed, 60px. Logo on the left (18px tall). On the right, a `Menu` button: a 48×48 hit area showing the text "Menu" and a 2-line icon, which morphs to "Close" and ×.
- **Behaviour:**
  - Transparent over the hero. Once `scrollY > 80` it switches to solid `rgba(11,11,13,.92)` with a 1px bottom line.
  - It hides on scroll down and shows on scroll up (translateY −100%, 300ms out-quart). It never hides while the menu is open or while focus is inside it.
  - **No backdrop blur.**
  - Over the paper contact section the header stays ink (it is solid by then), so there is no colour flip logic.

#### Mobile menu (`<MobileMenu>`): must open on the first tap, every time

**Structure:**
- A full-screen `role="dialog" aria-modal="true" aria-label="Menu"` panel in `--color-ink-2`, rendered with `createPortal` into `document.body` at `z-index: 100`. The header is `z-index: 90`, and the menu button is re-rendered inside the dialog's own top bar so Close sits in the same spot.
- Contents, top to bottom:
  - Links `Work` `About` `Toolkit` `Services` `Contact`: display 700 / 125% / UPPER, `clamp(2.5rem, 10vw, 4rem)`, with mono indices `01–05` in lilac.
  - A line.
  - The `makarydev19@gmail.com` link.
  - Social row: GitHub · Instagram · (LinkedIn if set).

**Reliability rules (the CODE agent must implement all of them; QA verifies them with a Playwright tap test on an iPhone-13 and a Pixel-7 profile):**
1. The trigger is a native `<button type="button">` with `aria-expanded` and `aria-controls`. Toggle on **`onClick` only**. No `onTouchStart`, no hover logic, no `preventDefault` on touch.
2. `touch-action: manipulation` on the button. No ancestor may have `pointer-events: none` or a transform that creates a stacking context under a fixed overlay. The header's hide transform is applied to an inner wrapper, never to the element that contains the button while the menu is open.
3. Open/closed state lives in a single React `useState` in `<SiteHeader>`. The animation must never gate the state. With Motion `AnimatePresence`, set `mode="sync"` (not `"wait"`) and `initial={false}`. If the user taps again during the exit animation, the menu re-opens immediately.
4. On open: call `lenis?.stop()` and set `document.documentElement.style.overflow = "hidden"` (no `position: fixed` body hack, which jumps on iOS). Mark `#main` and the footer `inert`. Move focus to the first link. On close, reverse all of this and return focus to the trigger.
5. Close on `Esc`, on a link tap (navigate after a 0ms close, letting the anchor scroll run through Lenis `scrollTo` or native), and on route change.
6. Menu motion is Framer Motion only, opacity and transform only (§5.10). Nothing runs on `pointerdown`.
7. No JS listener calls `preventDefault` on `touchmove` at the document level (Lenis with `syncTouch: false` does not).

#### Footer (`<SiteFooter>`), on every page

- **1440:** ink background, `.grid-site`, 96px top padding.
  - Row 1: cols 1–6 hold mono `© 2026 MAKARY YASSER` with mute `Designed & built by me with Next.js, GSAP & Lenis.`.
  - Cols 7–9 hold mono `SOCIAL` over the links GitHub ↗, Instagram ↗, LinkedIn ↗ (if set).
  - Cols 10–12 hold mono `CONTACT` over `makarydev19@gmail.com`, `makaryasser23@gmail.com` and `+20 155 594 4812` (a `tel:+201555944812` link).
  - Row 2 is the giant wordmark `MAKEND` in display 700 / 125%, `font-size: 21vw` (desktop) / `22vw` (mobile), bone at 6% opacity. It runs edge to edge, sits 48px below row 1, and is clipped at the baseline. Add `aria-hidden`.
  - Bottom-right: `Back to top ↑` (scrolls to `#top`).
- **390:** stacked: copyright, then SOCIAL and CONTACT as two columns side by side, then the wordmark, then back to top. 64px top padding.

#### Section label pattern (`<SectionLabel index="02" title="Selected work" meta="2026 · 4 PROJECTS" />`)
A mono row in mute: `(02)` in lilac, the title, and a right-aligned meta, with a 1px line below that spans the content width. It always sits 24px/16px above the section heading.

#### Section heading (`<OutlineHeading>`): the v1 Heading, rebuilt
Display 700 / 125% / UPPER at `--text-display`. Two stacked copies: an outlined copy (`-webkit-text-stroke: 1px var(--color-bone)`, transparent fill) underneath and a filled copy on top, revealed by `clip-path` (§5.4). Only the filled copy is read by screen readers. The outline copy is `aria-hidden`.

### 3.2 Home `/`

#### 3.2.1 Hero (`<Hero id="top">`): `min-height: 100svh` (min 640px desktop, 600px mobile)

**Copy**
- Mono eyebrow **[NEW]**: `MAKEND — PORTFOLIO 2026`
- H1 (visually the first name, structurally the full name): `<h1>Makary<span class="sr-only"> Yasser, front-end developer</span></h1>`. Displayed as `MAKARY` only. No `aria-label`, so search engines and screen readers get the same full text.
- **Hero lockup** (owner request, Nov 2026): `< MAKARY (portrait) >` on one line. The portrait (`/brand/portrait.webp`, alt `Portrait of Makary Yasser`) is a vertical pill (`rounded-full`) beside the name, a sibling of the h1, `next/image` with `preload` (above the fold). All sizes are in em of `.hero-lockup`, whose font size is `100cqw / 7.56` of the content box, so the row always spans col 1 → col 12 without wrapping (pill 0.96×1.4em desktop, 1×1.6em below 1024).
- Bracket glyphs: a lilac `<` before MAKARY and a lilac `>` after the portrait. These are SVG strokes taken from the logo's diamond bracket, 2px stroke, with height matching the cap height of one line. Add `aria-hidden`.
- Statement **[EDIT]** (v1: "Transforming Concepts into Seamless User Experiences."): `Transforming concepts into seamless user experiences.`
- Intro **[EDIT]** (v1: "Hi, I'm Makary a Next.js developer building seamless, responsive, and creative websites."): `Hi, I'm Makary, a Next.js developer building seamless, responsive and creative websites.`
- CTAs: primary `See selected work` (→ `#work`, lilac pill with ↓ icon) and secondary `Get in touch` (→ `#contact`, text link with an animated underline).
- Meta row (mono, mute) **[NEW]**, three cells: `ROLE` / `Front-end developer` · `STACK` / `Next.js · React · TypeScript` · `FOCUS` / `Motion & performance`. If `site.person.location` is set, a 4th cell `BASED IN` is added. It is null by default.
- Scroll cue (mono, bottom-right): `SCROLL` with a 40px vertical line that loops a 12px lilac segment downward.

**1440 layout** (`.grid-site`, 12 col):
- Eyebrow at cols 1–6, 120px from the top.
- Name at cols 1–12, `--text-mega` (≈138px), two lines. MAKARY is left-aligned at col 1 with `<` hanging in the left margin (−0.6em outdent). YASSER is right-aligned and ends at col 12, followed by `>`. Lines are 0.86 LH. That diagonal offset is the hero composition.
- Below it, 64px gap. Statement at cols 1–6 (`--text-h2`, bone). Intro at cols 8–11 (`--text-body-l`, mute), with the CTAs 24px below the intro.
- Meta row at the bottom: three cells at cols 1–3 / 4–6 / 7–9, sitting on a 1px line 40px above the bottom of the viewport. Scroll cue at col 12.
- Background: ink plus one soft lilac radial glow `radial-gradient(40% 50% at 78% 30%, rgba(203,172,249,.12), transparent 70%)`. This is a static CSS background, not a fixed layer, and has no blur filter.

**390 layout:**
- Eyebrow 96px from the top.
- Name `--text-mega` (48px). `<` and MAKARY on line 1, left-aligned. YASSER and `>` on line 2, right-aligned to the margin. The brackets are 0.8× scale.
- 32px gap, then the statement (`--text-h2`, 26px), 16px gap, then the intro (body-l, mute).
- CTAs stacked full width: primary pill 52px tall, secondary text link centred below it with 12px gap.
- Meta row as a 2×2 grid (3 cells plus an empty one) at the bottom, `padding-bottom: max(24px, env(safe-area-inset-bottom))`.
- The scroll cue is hidden.
- The glow moves to `at 80% 20%` at 60% size.

#### 3.2.2 About (`<About id="about">`)

**Copy**
- SectionLabel `(01) About` · meta `MAKARY YASSER`
- OutlineHeading: `ABOUT ME` **[QUOTE]** (v1 heading text)
- Lead statement **[EDIT]** (v1: "I'm a frontend web developer specializing in building fast, responsive, and modern websites using Next.js, React, Tailwind CSS, and TypeScript..."): `I'm a front-end web developer specializing in fast, responsive and modern websites built with Next.js, React, Tailwind CSS and TypeScript.`
- Second paragraph **[NEW]** (factual: based on the 4 shipped sites): `Lately I've been pushing the motion side: scroll-driven storytelling with GSAP and ScrollTrigger, interface physics with Framer Motion and smooth scrolling with Lenis, all tuned to stay smooth on real phones, accessible, and respectful of reduced-motion settings.`
- Facts list (`<dl>`, mono labels) **[NEW, factual]**:
  - `NOW` → `Building animated, high-performance marketing sites`
  - `STACK` → `Next.js · React · TypeScript · Tailwind CSS`
  - `MOTION` → `GSAP · Framer Motion · Lenis`
  - `CMS` → `Sanity`
- Portrait: moved to the hero lockup (Nov 2026). About no longer repeats it; the caption stays as a two-line mono side label at cols 1–3 (desktop only).

**1440 layout:**
- Label, then the heading across cols 1–12.
- 80px below: portrait at cols 1–3, a 240×240 circle. The source has its own white circle, so render it in a `rounded-full overflow-hidden` box with `object-fit: cover; scale: 1.08` so the white ring is cropped. Below it, mono caption `MAKARY YASSER — FRONT-END DEVELOPER`.
- Lead statement at cols 5–12 (`--text-lead`, bone). The words `Next.js`, `React`, `Tailwind CSS` and `TypeScript` are marked `<em class="key">` and turn lilac once read (§5.5).
- Second paragraph at cols 5–10 (body-l, mute), 32px below.
- `<dl>` at cols 5–12 as a 4-column row, each cell with a mono label over a body value, 1px line on top, 64px below the paragraph.

**390 layout:**
- Label, then the heading (`--text-display` 40px). It breaks to `ABOUT` / `ME`, which is intended.
- Portrait 160×160 circle, left-aligned, 40px below.
- Lead (22px), paragraph, then the `<dl>` as a 2×2 grid.

#### 3.2.3 Selected work (`<Work id="work">`): the chameleon section

**Copy**
- SectionLabel `(02) Selected work` · meta `2026 · 4 CONCEPT PROJECTS`
- OutlineHeading: `SELECTED WORK`
- Intro **[NEW]**: `Four self-initiated sites, four different worlds. Each one is a design and animation study, built end to end with Next.js, GSAP, Framer Motion and Lenis.`
- Per project (from `site.projects`), the card shows:
  - Index (`01`–`04`).
  - Mono tags `CONCEPT PROJECT · {category} · {year}`.
  - Title (display 700 / 125% / UPPER: `LUMEN ATELIER`, `KŌDO COFFEE`, `NOCTURNE`, `VANTA`).
  - Summary (1 line).
  - Three technique chips (`highlights[0..2].tag`).
  - Links: `View case study →` (primary, internal), `Live site ↗`, `Source ↗`.

**Structure.** `<ol>` of 4 `<li><article class="work-item" data-project="{slug}">`. The whole media area links to the case study, and the title is also a link (one accessible link name: "{title}, view case study"). Live and Source are separate links.

**1440 layout per item** (each item `min-height: 100vh`, content vertically centred, 160px between items):
- Left column, cols 1–4, `position: sticky; top: 120px`:
  - Index in mono plus a large counter `01` in display at `--text-h1`, outline style.
  - Tags.
  - Title (`--text-display`, wraps: `LUMEN` / `ATELIER`).
  - Summary (body-l).
  - Chips.
  - Links.
- Right column, cols 5–12: the **browser frame** (`<BrowserFrame>`):
  - A 36px chrome bar in `rgba(fg, .08)` with three 8px dots and the mono URL `lumen-atelier-nu-nine.vercel.app`.
  - Below it, `desktop.webp` at aspect 16:10 (`2880×1800`), radius 16px.
  - A phone frame (`<PhoneFrame>`, 9:19.5 aspect, 200px wide, radius 32px, 6px bezel in `fg` at 10%) holding `mobile.webp` overlaps the bottom-right corner of the browser frame (offset −40px right, −64px bottom) for depth.
- The sticky left column is CSS `position: sticky`. **It is not a GSAP pin.**

**390 layout per item** (no sticky, no min-height; 96px between items):
- Mono index and tags.
- Browser frame full-bleed minus 20px margins, chrome bar 28px, URL hidden (dots only).
- Title (`--text-display` 40px), summary, chips (horizontal row, wrapping).
- Primary `View case study →` as a full-width 52px pill, then `Live site ↗` and `Source ↗` as two 44px half-width outline buttons.
- **The phone frame is not shown on mobile**, because the phone is already the frame. The desktop screenshot is the media.

**Colour shift.**
- Section background, text colours and accent are driven by CSS variables on `#work`: `--w-bg`, `--w-fg`, `--w-muted` and `--w-accent`.
- Defaults are ink, bone, mute and lilac.
- As each item becomes active (§5.6) they tween to that project's `bg`, `fg`, `muted` and `accentText`.
- The heading and intro are above the first item and stay on the ink defaults.
- After item 04 ends, the variables tween back to ink before Toolkit.
- Chips and outline buttons use `--w-fg` at a 24% border. The primary button uses `--w-accent` fill with `--w-bg` text (ratios all ≥ 5.6, per the table in §2.1, except Lumen where fill `#9A4426` with text `#F3EEE6` = 5.6 ✔).

#### 3.2.4 Toolkit (`<Toolkit id="toolkit">`)

**Copy**
- SectionLabel `(03) Toolkit` · meta `WHAT I BUILD WITH`
- OutlineHeading `TOOLKIT` **[NEW]** (v1 had skills under the "About Me" heading)
- Three groups (`<ul>` each, mono group label):
  - `CORE` → HTML, CSS, JavaScript, TypeScript
  - `FRAMEWORKS & STYLING` → React, Next.js, Tailwind CSS, Sanity
  - `MOTION` → GSAP, ScrollTrigger & SplitText, Framer Motion, Lenis
- Marquee band (decorative, `aria-hidden`): `NEXT.JS ✦ REACT ✦ TYPESCRIPT ✦ TAILWIND CSS ✦ GSAP ✦ FRAMER MOTION ✦ LENIS ✦ SANITY ✦`, duplicated once for the loop.

**Icons.** Move the existing inline SVGs from `data.tsx > Icons` (Next.js, React, HTML, CSS, TypeScript, Tailwind) into `src/components/icons/tech.tsx`.
- Recolour all of them to `currentColor` monochrome (bone) so the wall reads as one system. The current multi-colour fills fight the palette.
- Add simple monochrome marks for JavaScript (a "JS" square), Sanity, GSAP, Framer Motion and Lenis. Draw these as simple original glyphs: a 24px square with the initial in mono, so there is no brand-logo licensing question.
- **Do not reuse the `js` icon in data.tsx, because it is the Node.js logo.**

**1440:**
- Label, then the heading.
- 64px below: three groups in cols 1–4 / 5–8 / 9–12. Each item is a 72px row (1px line on top): a 28px icon, then the name in `--text-h3`, then a right-aligned mono index (`01`…). Hover (fine pointer) moves the row's background to ink-2 and the icon to lilac, 150ms.
- The marquee band sits 96px below, full-bleed, 120px tall, display 700 / 125% at 72px, bone at 10% opacity with the `✦` in lilac.

**390:**
- Groups stacked, rows 60px, icon 24px.
- Marquee at 40px font, 72px tall.

#### 3.2.5 Services (`<Services id="services">`)

**Copy** (all **[QUOTE]** from `data.tsx > services`):
- SectionLabel `(04) Services` · meta `FOR CLIENTS & TEAMS` **[NEW]**
- OutlineHeading `SERVICES` **[QUOTE]**
- `01` **Custom Website Development**. "Fully responsive, fast-loading websites built with modern frameworks like Next.js and React."
- `02` **UI/UX Design Integration**. "Clean and intuitive interfaces styled using Tailwind CSS, with attention to detail and user experience."
- `03` **TypeScript/JavaScript Development**. "Flexible development using either JavaScript or TypeScript for reliable and maintainable codebases."
- `04` **Smooth Animations**. "Enhanced user experience through modern and seamless animations."
- `05` **SEO Optimization**. "Built-in best practices for search engines to ensure visibility and ranking."
- Optional proof link under `04` **[NEW]**: `See it in the work →` (→ `#work`).

**1440:** an `<ol>` of rows with a 1px line between them.
- Each row is 140px: number in mono lilac at col 1, title at cols 2–6 (`--text-h2`), description at cols 8–11 (body-l, mute), and a 24px `↗`-style plus glyph at col 12.
- Hover (fine pointer): the row's title shifts x +12px (300ms out-quart), the description goes from mute to bone, and the plus rotates 45°.

**390:** each row is `padding: 28px 0`. Number and title on one line (number mono 13px above the title is acceptable), with the description below. No plus glyph.

#### 3.2.6 Contact (`<Contact id="contact">`): light paper panel

**Copy**
- SectionLabel `(05) Contact` · meta `SAY HELLO` **[NEW]**. If `site.person.availability` is set, use `OPEN TO PROJECTS & ROLES` instead. Never promise a response time; the repo doesn't state one.
- Heading **[EDIT]** (v1: "Lets Get in Touch"): `Let's get in touch` (display 700 / 125% / UPPER at `--text-display`, ink).
- Email (large, `--text-h1`, ink, underlined on hover): `makarydev19@gmail.com`. Beside it, a `Copy` button: 44px pill, outline, label toggles to `Copied` with a check for 2s and `aria-live="polite"` announces "Email copied". This keeps the v1 click-to-copy, but as a separate button so the email itself stays a `mailto:` link.
- Secondary (mono, ink-mute): `OR CALL` `+20 155 594 4812`.
- **Form** (`<ContactForm>`), posts to `https://formspree.io/f/mrbqvdzj` exactly as v1 (JSON, `Accept: application/json`). Fields:
  - `Name` (required, `autocomplete="name"`)
  - `Email` (required, `type="email"`, `autocomplete="email"`)
  - `Phone` *(optional)* (`type="tel"`, `autocomplete="tel"`). **Changed from v1**, where it was required; fewer required fields means more messages.
  - `Message` (required, textarea, 5 rows, `minLength` 10)
  - Submit `Send message` (magnetic, ink fill, paper text, 56px tall). While submitting the label reads `Sending…`. On success the form is replaced by a status panel: `Message sent. Thanks, I'll get back to you soon.` **[EDIT of v1 toast "Message sent successfully!"]** and a `Send another` text button. On error: an inline banner `Couldn't send your message. Please try again, or email me directly at makarydev19@gmail.com.` **[EDIT of v1 "Something went wrong. Please try again."]**
  - Validation: visible labels above inputs (never placeholder-only). Validate on blur. Clear an error as soon as the user types. Errors are linked via `aria-describedby`. On submit, focus moves to the first invalid field. Include a honeypot field `_gotcha` (Formspree convention), visually hidden.

**1440:** paper background, rounded top corners 32px (it overlaps the end of Services by 32px, a nod to v1's rounded white panel).
- Heading at cols 1–7.
- Email row at cols 1–7, 48px below, then the phone line.
- Form at cols 8–12, aligned with the top of the heading: name and email side by side, phone full width, message full width, submit full width.
- Inputs: paper-2 fill, 1px border, radius 8px, 56px tall, label in mono 12 ink-mute. Focus: 2px lilac-ink ring.

**390:** heading (40px, breaks to 3 lines `LET'S` / `GET IN` / `TOUCH`), then the email at `--text-h3`, which must not overflow (use `overflow-wrap: anywhere`). Copy button on its own line. Phone. Form, all fields full width. 80px bottom padding before the footer.

### 3.3 Case study `/work/[slug]`

One template (`<CaseStudy project={...} />`) for all 4. Section order:

1. **CaseHero.** The background is the **project's own `bg`** and the text is its `fg` (this band only).
   - Mono row: `({index}) CASE STUDY · CONCEPT PROJECT · {category} · {year}`.
   - Title `--text-mega` (`LUMEN ATELIER` etc.).
   - Summary at `--text-lead`.
   - Meta grid, 4 cells:
     - `ROLE` → `Design & front-end development`
     - `TYPE` → `Self-initiated concept`
     - `STACK` → `stack.join(" · ")`
     - `LINKS` → `Live site ↗` / `Source ↗`
   - Below that, the **desktop screenshot in a BrowserFrame**: `priority` and the LCP element of the page.
   - 1440: title at cols 1–12; summary at cols 1–7; meta grid in cols 1–3 / 4–6 / 7–9 / 10–12; frame at cols 2–11, 96px below.
   - 390: everything stacked; meta grid 2×2; frame full width minus margins.
   - The band ends 50% of the way through the frame (the frame straddles the colour boundary into ink).
2. **Overview.** Mono label `OVERVIEW` at cols 1–3, `intro` at cols 5–11 in `--text-lead`. On 390, stacked.
3. **Challenge** and **Approach.** Two blocks, each with a mono label at cols 1–3 and body-l at cols 5–10.
4. **Scroll-through** (`<ScrollThrough>`):
   - Lumen, Kōdo, VANTA: `full.webp` (the full-page capture) inside a BrowserFrame of fixed height `min(80vh, 760px)`, cols 2–11. Desktop: scrolling moves the image up inside the frame (§5.12). Mobile: the frame is `aspect-ratio: 9/14` and shows the top of the page. A `View full page ↗` link opens `full.webp` in a new tab.
   - NOCTURNE (no full capture): a two-up gallery `lineup.webp` + `tickets.webp`, each in a BrowserFrame (cols 1–6 / 7–12; stacked on mobile) with captions `Lineup: cursor-following generative posters` and `Tickets: tilt cards with pointer glare`.
5. **On mobile** (`<MobileShowcase>`): `mobile.webp` in a PhoneFrame (280px wide desktop, centred at cols 7–10, with a mono caption at cols 2–5: `390 PX — THE SAME STORY, REBUILT FOR TOUCH` and the project's `mobileNote` sentence). On 390 the PhoneFrame is 240px wide, centred.
6. **Motion highlights** (`<MotionHighlights>`): label `(MOTION) HIGHLIGHTS`. An `<ol>` of 4 rows with hairlines between them:
   - 1440: number in mono at col 1, title in h3 at cols 2–5, description in body at cols 6–11, tag pill right-aligned at col 12.
   - 390: number and tag on one row, then the title, then the description.
7. **Palette & type** (`<PaletteStrip>`): 4 swatches full-width (240px tall desktop / 96px mobile, as a 2×2 grid on mobile). Each shows its mono hex at bottom-left in `fg` or `bg`, whichever passes 4.5:1, plus a mono fonts line below.
8. **Stack** (`<StackList>`): pills (36px, 1px line border, mono 12).
9. **Links row**: two large buttons, `Visit live site ↗` (lilac fill) and `View source on GitHub ↗` (outline). Full-width stacked on mobile.
10. **NextProject**: a full-width link block, 70vh desktop / 56vh mobile, in the **next project's `bg`/`fg`**. Mono `NEXT CASE ({n+1})`, title `--text-mega`, and the next project's desktop screenshot peeking at cols 8–12 (desktop only). 04 wraps to 01.
11. Footer.

#### Case study copy (final; **[NEW]**, adapted from `05-index-portfolio/DESIGN.md` and corrected against each site's README)

**01 · Lumen Atelier**
- slug `lumen-atelier` · category `Architecture studio` · year `2026`
- live `https://lumen-atelier-nu-nine.vercel.app` · source `https://github.com/makarydev19/lumen-atelier`
- summary: `A slow, light-filled site for an architecture studio, where every image opens like a window.`
- intro: `Lumen Atelier is a fictional architecture and interiors studio that designs with daylight. The site is paced like a walk through one of its buildings: warm plaster tones, deep shadow, one terracotta accent and heavy, expo-eased motion. Nothing bounces and nothing spins.`
- challenge: `Luxury studios live on imagery, but heavy galleries are slow and look generic. I wanted a sense of space and slowness without the site feeling sluggish, and type that carries as much atmosphere as the pictures. Every visual had to be original SVG, with no stock photography.`
- approach: `I paired Instrument Serif with Hanken Grotesk on a warm off-white and kept terracotta for the one word in each headline that matters. Every image sits in an arched frame that opens with a clip-path reveal. The archive runs on a pinned horizontal track on wider screens and falls back to a native scroll row on phones, so the page stays short and the gallery feels like a corridor.`
- mobileNote: `On phones the horizontal pin becomes a native swipe row and the cursor effects switch off.`
- highlights:
  1. `Preloader to curtain`: A 00–100 counter holds until the fonts are ready, then the panel wipes away into the hero. It plays once per session. Tag `GSAP TIMELINE`
  2. `Arched window reveals`: Arches open with a clip-path while the image settles from 1.25× scale, with inner parallax for depth. Tag `CLIP-PATH`
  3. `Word-by-word philosophy`: The studio statement brightens word by word as you scroll, and the accent words warm to terracotta. Tag `SPLITTEXT`
  4. `Pinned horizontal gallery`: Vertical scroll drives five projects sideways, with a progress bar and a rolling 01–05 counter. Tag `PIN + SCRUB`
- stack: `Next.js 16`, `TypeScript`, `Tailwind CSS 4`, `GSAP`, `ScrollTrigger`, `SplitText`, `Framer Motion`, `Lenis`
- fonts: `INSTRUMENT SERIF + HANKEN GROTESK`
- swatches: `#F3EEE6` `#E7DFD2` `#1C1A18` `#B4532F`

**02 · Kōdo Coffee**
- slug `kodo-coffee` · category `Coffee e-commerce` · year `2026`
- live `https://kodo-coffee.vercel.app` · source `https://github.com/makarydev19/kodo-coffee`
- summary: `Coffee with a pulse: a product story for a roastery that runs on a heartbeat.`
- intro: `Kōdo (鼓動) is Japanese for "heartbeat", and this fictional Portland roastery's site runs on one. An ECG line traces the hero, the bag beats in time with it, and a scroll-driven story follows the beans from the roastery to three farms before handing over to a real shopping flow.`
- challenge: `Product storytelling pages often bury the buy button under scroll theatre. Kōdo needed narrative chapters for three origins and a working shop (roast scale, product grid, cart) without the two fighting each other.`
- approach: `One SVG coffee bag is the protagonist. It turns in 3D between pinned origin chapters while routes draw across a dot-matrix map. Commerce moments switch to Framer Motion springs (filtering, size controls, an add-to-bag dot that flies into the header) so they feel tactile and instant.`
- mobileNote: `On phones the pinned origin story becomes stacked chapters under a sticky map strip.`
- highlights:
  1. `Heartbeat hero`: The ECG draws in and the bag pulses lub-dub, timed to the wave's peaks measured from the path. Tag `DRAWSVG`
  2. `Pinned origin story`: One scrubbed timeline turns the bag, rolls chapter copy and draws routes to Ethiopia, Colombia and Sumatra. Tag `SCROLLTRIGGER`
  3. `Roast scale`: A native range input drives a MotionValue, so the bean darkens and morphs live and springs to the nearest stop. Tag `MOTION VALUES`
  4. `Fly-to-cart`: Add to bag launches a dot into the header badge, which wobbles and counts up as it lands. Tag `SPRINGS`
- stack: `Next.js 16`, `TypeScript`, `Tailwind CSS 4`, `GSAP`, `ScrollTrigger`, `SplitText`, `DrawSVG`, `MotionPath`, `Framer Motion`, `Lenis`
- fonts: `BRICOLAGE GROTESQUE + INSTRUMENT SANS + JETBRAINS MONO`
- swatches: `#22130B` `#F4EBDC` `#E6C79C` `#FF5B1A`

**03 · NOCTURNE**
- slug `nocturne-festival` · category `Music festival` · year `2026`
- live `https://nocturne-festival.vercel.app` · source `https://github.com/makarydev19/nocturne-festival`
- summary: `Three nights inside a power station: a loud, kinetic festival site that reacts to you.`
- intro: `NOCTURNE is a fictional three-night electronic festival inside a decommissioned power station. The site had to feel like the moment the lights cut and the bass drops, while still letting people scan the lineup, find the stages and buy tickets on a phone late at night.`
- challenge: `Festival sites must hype and inform at the same time. The risk was motion so aggressive it hurts readability, and a lineup people actually need to scan. Glitch effects also raise real flashing-safety concerns.`
- approach: `Motion follows the visitor's energy. Headlines decode like a corrupted broadcast, marquees lean into scroll speed, and hovering an artist spawns a generative poster that trails the cursor. Underneath, the lineup is a plain semantic list, nothing flashes more than three times a second, and a Pause motion toggle applies the reduced-motion version site-wide.`
- mobileNote: `On phones the signal field draws fewer lines at 30fps, ticket tiers become a snap carousel and the pinned panels become simple fade-ups.`
- highlights:
  1. `Scramble hero`: NOCTURNE rises from a mask while each character glitch-decodes, then the live countdown takes over. Tag `SCRAMBLETEXT`
  2. `Velocity marquees`: Rotated ticker bands speed up, skew and reverse with your scroll direction. Tag `SCROLLTRIGGER`
  3. `Cursor posters`: Each artist gets a deterministic generative poster that follows the pointer on a spring. Tag `FRAMER MOTION`
  4. `Route transitions`: Five lime columns wipe up while the destination label decodes, then focus lands on the new heading. Tag `APP ROUTER`
- stack: `Next.js 16`, `TypeScript`, `Tailwind CSS 4`, `GSAP`, `ScrollTrigger`, `SplitText`, `ScrambleText`, `Framer Motion`, `Lenis`, `Canvas`
- fonts: `BIG SHOULDERS DISPLAY + SPACE GROTESK + JETBRAINS MONO`
- swatches: `#07070A` `#EDEBF2` `#7B3BFF` `#C6FF1A`

**04 · VANTA**
- slug `vanta-ev` · category `Hypercar launch` · year `2026`
- live `https://vanta-ev.vercel.app` · source `https://github.com/makarydev19/vanta-ev`
- summary: `Drawn in darkness, defined by light: a launch site for an electric hypercar, built entirely in SVG.`
- intro: `VANTA is a fictional marque and UMBRA its first all-electric hypercar. The page works like a dark studio. You never see the car fully lit. Light sweeps across a black body, rim light picks out its edges, and cyan HUD lines trace its engineering as you scroll.`
- challenge: `Car launches usually lean on video and WebGL. Here every visual had to be SVG and CSS: crisp at any size, light to load, and still slow and expensive-feeling enough for a hypercar reveal.`
- approach: `I treated the page like a film. An ignition intro sweeps light across the name and reveals the car, specs count up over ghost copies so the layout never shifts, and the cockpit HUD draws in stage by stage. The configurator uses Framer Motion shared layout so swatches, spokes and price move as one system.`
- mobileNote: `On phones the horizontal design track becomes a native, keyboard-scrollable row and nothing pins.`
- highlights:
  1. `Ignition intro`: The outline name rises char by char, a CSS @property light sweep crosses it, and the rim line draws in. Tag `SPLITTEXT`
  2. `Instrumented specs`: Counters roll over a ghost of their final value, and the power curve wipes in with clip-path. Tag `SCROLLTRIGGER`
  3. `Horizontal design track`: Four engineering systems pin and slide sideways, each revealed through containerAnimation. Tag `PIN + SCRUB`
  4. `Configurator`: Shared layoutId rings, a char-staggered paint name and a spring-animated total. Tag `LAYOUT ANIMATION`
- stack: `Next.js 16`, `TypeScript`, `Tailwind CSS 4`, `GSAP`, `ScrollTrigger`, `SplitText`, `Framer Motion`, `Lenis`
- fonts: `MICHROMA + INTER TIGHT + JETBRAINS MONO`
- swatches: `#08090B` `#171A1F` `#C3C9D2` `#5CE1FF`

**Do not add metrics** (Lighthouse scores, timelines in weeks) unless QA measures them on the live URLs and records the measured value in `site.ts`.

### 3.4 404
Ink page. Mono `ERROR 404`. Display mega `< 404 >` with lilac brackets. Body `This page isn't between the brackets.` **[NEW]** and a `Back home` pill.

### 3.5 Metadata
- `title`: `Makary Yasser — Front-end Developer` (template `%s · Makary Yasser`; case pages `Lumen Atelier · Case study · Makary Yasser`).
- `description` **[EDIT of v1 H2]**: `Makary Yasser is a Next.js developer building seamless, responsive and creative websites with React, TypeScript, Tailwind CSS, GSAP and Framer Motion.`
- OG image (`app/opengraph-image.tsx`, 1200×630): ink background, lilac `< >`, `MAKARY YASSER` in Archivo expanded, mono `FRONT-END DEVELOPER — MAKEND`. Case pages use their desktop screenshot via `generateMetadata` → `openGraph.images`.
- Favicon: `app/icon.png` cropped from the logo's bracket diamond (64×64, transparent) plus `apple-icon.png` 180×180 on ink.
- `themeColor: #0B0B0D`, `lang="en"`.

---

## 4. Media plan

### 4.1 Project screenshots → `public/projects/<slug>/`

Source PNGs are 2880×1800 (desktop, @2x of 1440×900), 780×1688 (mobile, @2x of 390×844) and 2880×~19–23k (full page), at 1–8 MB each. **Pre-convert once** with a committed script `scripts/prepare-media.mjs` (uses `sharp`, a devDependency). Write the outputs to the repo and commit them. Do not commit the PNGs.

| Source | Output | Size | Format | Notes |
|---|---|---|---|---|
| `0n-*/screenshots/desktop.png` | `desktop.webp` | 2400×1500 | WebP q80 | Card and case hero. ≈150–300 KB |
| `…/mobile.png` | `mobile.webp` | 780×1688 | WebP q80 | Phone frames |
| `…/full-desktop.png` (Lumen, Kōdo, VANTA) | `full.webp` | 1440 wide (height ≈ 9.5–11.5k) | WebP q72 | Scroll-through. WebP max dimension is 16383, so 1440 wide stays under it. Serve with `unoptimized` (it is pre-optimized, and the Next optimizer should not resize a 10k-tall image) |
| `03-…/lineup.png`, `tickets.png` | `lineup.webp`, `tickets.webp` | 2400×1500 | WebP q80 | NOCTURNE gallery |
| (same as desktop) | `blur` | 16×10 | base64 in `site.ts` | `placeholder="blur"` data URL, generated by the script |

Slugs: `lumen-atelier`, `kodo-coffee`, `nocturne-festival`, `vanta-ev`.

**next/image usage** (always pass `width`/`height` from `site.ts` so the aspect ratio is reserved and CLS is 0):

| Where | `sizes` | priority / loading |
|---|---|---|
| Work card desktop shot | `(min-width:1024px) 58vw, calc(100vw - 40px)` | first card `loading="eager"` and `fetchPriority="low"` (it is below the fold). Others lazy |
| Work card phone shot (≥1024 only) | `200px` | lazy |
| Case hero shot | `(min-width:1024px) 80vw, calc(100vw - 40px)` | **`priority`** (LCP) |
| Scroll-through `full.webp` | n/a (`unoptimized`, `width=1440` with its true height) | lazy, `decoding="async"` |
| Mobile showcase | `(min-width:1024px) 280px, 240px` | lazy |
| NextProject peek | `(min-width:1024px) 33vw, 0px` (hidden on mobile via CSS, plus `sizes` 0 so nothing downloads) | lazy |

`next.config.ts`: `images.formats = ["image/avif","image/webp"]` and `qualities: [70, 80]`. Remove the `flaticon` remote pattern.

Alt text pattern: `"{Title} homepage on desktop: {one-line description}"`. Store each one in `site.ts` and write all four (for example, Lumen: `Lumen Atelier homepage on desktop: serif headline "Rooms that hold the light." beside an arched window illustration.`; Kōdo: `Kōdo Coffee homepage on desktop: "Coffee with a pulse." headline, an orange heartbeat line and a Heartbeat Espresso bag.`; NOCTURNE: `NOCTURNE homepage on desktop: giant condensed NOCTURNE title over lime signal lines with a live countdown.`; VANTA: `VANTA homepage on desktop: outlined UMBRA wordmark over a dark hypercar silhouette with a cyan rim light.`). Mobile alts follow the same pattern with "on a phone".

### 4.2 Portrait
- `public/pp.png` (432×432) becomes `public/brand/portrait.webp` (432×432, q85) via the same script.
- Render it at a max of 240px CSS (432px source = 1.8× density at 240px; acceptable) with `sizes="(min-width:1024px) 240px, 160px"` and `placeholder="blur"`.
- **Do not upscale.** Flag to the owner in `README` that a ≥1000px portrait would allow a larger treatment.

### 4.3 Logo
- The script trims `public/logo.png` (white) with `sharp().trim()` and writes `public/brand/makend-light.png` (≈400×110). It does the same for `myLogo.png` → `makend-dark.png` (used on the OG image only if needed).
- Render through `next/image` with `height={20}` and `width` from the trimmed ratio, `priority` in the header.
- In the light logo, the bracket diamond is dark grey on transparent, so it is nearly invisible on ink. That is acceptable, and the hero's lilac SVG brackets carry the motif instead.
- **Owner TODO (in README):** an SVG version of the logo would be sharper. Do not hand-trace it in this pass.

### 4.4 Generated SVG
These are all inline SVG components: the bracket `<` `>` (a 2px stroke path; the diamond corner geometry is a 45° chevron with a square cap matching the logo), arrow icons (`↗`, `→`, `↓`), the tech glyphs, browser-frame dots and the phone bezel. **No icon library.**

---

## 5. Motion storyboard

### 5.0 Global rules (read first)

**Architecture.**
- Sections are Server Components that render the **final, fully visible state**.
- One client `<MotionRoot>` (in layout) owns Lenis, the ScrollTrigger config and the page transition.
- Each animated section has a small client hook in `src/animations/` that targets `data-anim="…"` attributes inside one `gsap.matchMedia()` context (via `useGSAP` with `scope`).
- Start states are set **only** by GSAP inside matchMedia when motion is allowed, so reverting the context restores the authored page.
- With no JS, all content is visible. The hero intro hide class is added by a tiny inline script in `<head>` only if `!matchMedia(MQ.reduce).matches`, and a 2.5s CSS fail-safe removes it.

**Setup** (`src/animations/gsap.ts`):
```ts
gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
ScrollTrigger.config({ ignoreMobileResize: true, autoRefreshEvents: "visibilitychange,DOMContentLoaded,load" });
gsap.defaults({ ease: "expo.out", duration: 0.9 });
// Re-run ScrollTrigger.refresh() after document.fonts.ready and after all next/image onLoad in the work section.
```

**Lenis** (`<SmoothScroll>`):
- Create it **only** when `(pointer: fine) and (prefers-reduced-motion: no-preference)`, with `lerp: 0.1, wheelMultiplier: 1, syncTouch: false`.
- Drive it from `gsap.ticker` (`lenis.raf(time*1000)`, `gsap.ticker.lagSmoothing(0)`) and `lenis.on("scroll", ScrollTrigger.update)`.
- Touch devices get **native scroll**. This is a deliberate choice: native momentum on phones is smoother than any JS emulation.
- Anchor links use `lenis.scrollTo(target, { offset: -72, duration: 1.1 })` when Lenis exists, otherwise `scrollIntoView({ behavior: "smooth" })` (and `auto` under reduced motion).

**Mobile rules** (apply to every `MOBILE` row below; QA checks each one on a throttled mid phone profile, Moto G Power class, CPU 4× slowdown):
1. **Never pin on screens < 1024px.** Use CSS `position: sticky` for anything that should hold.
2. **No scrub on per-word or per-character splits on mobile.** Splits on mobile are by `lines` only, played once (`toggleActions: "play none none none"`, `once: true`).
3. Where a scrub remains on mobile, it must be numeric (`scrub: 0.5`), drive a single element, and use `transform` or `opacity` only.
4. Animate only `transform`, `opacity`, `clip-path: inset()` (one-shot only on mobile) and CSS-variable colours (the Work section shift, one property group per tween).
5. No fixed overlays (grain, noise, vignette), no `filter: blur`, no `backdrop-filter`, no `mix-blend-mode`, no box-shadow animation.
6. Apply `will-change: transform` only during an animation (`onStart`/`onComplete`), never permanently, except on the marquee track.
7. Use `100svh`, never `100vh`, for the hero. Never call `ScrollTrigger.refresh()` on `resize` alone (ignoreMobileResize handles address-bar changes).
8. Limit staggered groups to 6 targets. Use durations × 0.75.
9. No custom cursor, no magnetism, no hover-only content. Every hover effect has a focus-visible equivalent and is not required on touch.

**Reduced motion** (`(prefers-reduced-motion: reduce)`): no Lenis, no preloader, no pins, scrubs, splits, marquee motion or cursor. Content renders in its final state. Allowed: opacity fades ≤ 200ms for menu and route changes, and colour changes in Work (instant). Framer Motion runs under `<MotionConfig reducedMotion="user">`.

Each table row lists: **Trigger · Library · From → To · Duration · Ease · Stagger**, then DESKTOP, MOBILE and REDUCED variants.

### 5.1 Preloader (`<Preloader>`), first visit per session only, ≤ 1.3s total

**Trigger.** First load, with `sessionStorage.mk_seen` unset. An inline head script sets `html.has-preloader` before paint only if it is unset and motion is allowed. Otherwise the preloader never renders. It is also skipped on direct entry into `/work/*`, where content matters more.

| t (s) | Step | Lib |
|---|---|---|
| 0.00 | Full-screen ink layer with the two lilac brackets `<` `>` centred, touching (gap 0), 64px tall (48px mobile). Mono `MAKEND` hidden between them. | — |
| 0.10–0.60 | Brackets slide apart: `<` x 0 → −120px, `>` x 0 → +120px (mobile ±84px), `expo.out` 0.5s. At the same time the `MAKEND` letters rise (yPercent 100 → 0 inside a mask, chars stagger 0.03; on mobile the whole word moves as one, no char split). | GSAP |
| 0.60–0.75 | Hold. Wait until `document.fonts.ready` resolves, capped at 0.3s extra. | — |
| 0.75–1.25 | Exit: the whole layer moves `yPercent: 0 → −100` (`power4.inOut`, 0.5s). The hero intro (§5.2) starts at 0.95 so the two overlap. | GSAP |
| end | Set `sessionStorage.mk_seen = 1` and remove the node. | — |

The preloader is `aria-hidden`. Content underneath is already in the DOM (LCP text is painted). Focus is not trapped.
MOBILE: the same sequence at ±84px, with no char split.
REDUCED: never shown.

### 5.2 Hero intro, on load (or after the preloader)

| Element | Trigger | Lib | From → To | Dur | Ease | Stagger |
|---|---|---|---|---|---|---|
| Brackets `<` `>` | t=0 | GSAP | Start together at the horizontal centre of the name block (x offset computed), opacity 0 → 1 (0.2s), then slide out to their resting positions | 1.0 | expo.out | — |
| Name lines MAKARY / YASSER | t=0.15 | GSAP SplitText `type:"lines,chars"` with `mask:"lines"` | DESKTOP: chars `yPercent 110 → 0`, from the centre outward (`stagger: { each: 0.025, from: "center" }`), the "opened between the brackets" gesture | 1.2 | expo.out | 0.025 chars |
| Eyebrow | t=0.1 | GSAP | opacity 0 → 1, y 12 → 0 | 0.6 | power3.out | — |
| Portrait pill | t=0.3 (mobile 0.15), once the photo is decoded (capped 0.7s) | GSAP | `clip-path: inset(0 50% 0 50% round 999px)` → `inset(0 round 999px)` (fromTo, both strings explicit), inner photo scale 1.3 → 1 | 1.1 / 1.5 (×0.75 mobile) | expo.out | — |
| Statement | t=0.55 | SplitText lines, mask | yPercent 100 → 0 | 0.9 | expo.out | 0.08 |
| Intro + CTAs | t=0.75 | GSAP | opacity 0 → 1, y 16 → 0 | 0.7 | power3.out | 0.07 |
| Meta row line | t=0.85 | GSAP | scaleX 0 → 1 (origin left) | 0.9 | expo.out | — |
| Meta cells | t=0.95 | GSAP | opacity 0 → 1, y 10 → 0 | 0.6 | power3.out | 0.07 |
| Scroll cue | t=1.2 | CSS keyframes | lilac segment `translateY(-100%) → translateY(300%)`, 1.6s infinite | — | ease-in-out | — |

**Scroll-out (DESKTOP only):** ScrollTrigger on the hero, `start: "top top"`, `end: "bottom top"`, `scrub: 0.6`. The name block moves `yPercent: 0 → -12`, the brackets move further apart (x ± 40px), the photo drifts inside its pill (`yPercent 0 → 7`) and the glow layer moves `yPercent: 0 → 20`. Transform only.

**Pointer depth (DESKTOP only, mouse):** the photo follows the pointer inside the pill (±9/±7px) while the pill leans the other way (±4/±3px), via `gsap.quickTo`, transform only.

**MOBILE:**
- The name is split by **lines only** (no chars). Each line goes `yPercent 110 → 0`, duration 0.9, stagger 0.08.
- Brackets fade and slide from ±24px (not from the centre).
- Everything else as desktop × 0.75.
- No scroll-out scrub.
- The total intro must finish within 1.1s.

**REDUCED:** no intro; everything is visible at t=0.

### 5.3 Header and nav

| Element | Trigger | Lib | Motion |
|---|---|---|---|
| Header solid bg | ScrollTrigger `start: 80px` | GSAP `toggleClass` | Background and border appear via CSS `transition: background-color 300ms` |
| Hide/show | scroll direction (ScrollTrigger `onUpdate` self.direction, throttled to state changes) | GSAP | inner wrapper `yPercent 0 ↔ -100`, 0.3s power3.out. **Never hides when `scrollY < 200`, while the menu is open, or while focus is inside the header** |
| Active section dot | ScrollTrigger per section, `start: "top 50%"`, `end: "bottom 50%"` | Motion `layoutId="nav-dot"` | Dot slides between links (spring) |
| Nav link hover | hover / focus-visible | CSS | Underline `scaleX 0 → 1` from left, 300ms out-quart; out from right |
| `Let's talk` | fine pointer | Magnetic (§5.13) | — |

MOBILE: the same hide/show (it is a cheap transform). There are no nav links, so the dot is not used.
REDUCED: the header never hides; no dot animation (jump).

### 5.4 Section labels and OutlineHeadings (shared by About, Work, Toolkit, Services, Contact)

| Element | Trigger | Lib | From → To | Dur | Ease |
|---|---|---|---|---|---|
| Label line | `top 85%`, once | GSAP | scaleX 0 → 1 (origin left) | 0.9 | expo.out |
| Label text | same | GSAP | opacity 0 → 1, y 8 → 0 | 0.6 | power3.out |
| Heading fill copy | `top 80%` → `top 35%` | GSAP | DESKTOP: `clip-path: inset(0 100% 0 0)` → `inset(0 0% 0 0)`, **scrubbed** (`scrub: 0.6`), so the filled heading writes over its outline as you scroll (v1's stroke-to-fill idea). One element, one property | scrub | none |
| Heading outline copy | static | — | — | — | — |

MOBILE: the fill copy plays once at `top 85%`: `inset(0 100% 0 0)` → `inset(0 0 0 0)`, 0.9s, expo.out. No scrub.
REDUCED: the fill copy is fully visible.

### 5.5 About

| Element | Trigger | Lib | From → To | Dur/scrub | Ease | Stagger |
|---|---|---|---|---|---|---|
| Portrait (now in the hero, §5.2) | — | GSAP | Bracket open: `clip-path: inset(0 50% 0 50% round 999px)` → `inset(0 0% 0 0% round 999px)`, inner img scale 1.2 → 1.08 | 1.0 | expo.out | — |
| Lead statement | DESKTOP: `start: "top 75%"`, `end: "bottom 45%"` | SplitText `type:"words"` | Word `opacity 0.18 → 1`, **scrub: 0.5**, no pin. `.key` words also tween `color` bone → lilac at their turn | scrub | none | 0.03 (within the timeline) |
| Paragraph 2 | `top 85%`, once | SplitText lines, mask | yPercent 100 → 0 | 0.9 | expo.out | 0.08 |
| `<dl>` cells | `top 85%`, once | GSAP | line scaleX 0 → 1, then text opacity 0 → 1, y 10 → 0 | 0.7 | power3.out | 0.07 |

MOBILE:
- Lead statement: **no word split and no scrub.** SplitText `lines` with mask, played once at `top 85%` (yPercent 100 → 0, 0.7s, stagger 0.06). The `.key` words are lilac from the start (CSS).
- Portrait: the same clip open (one-shot) at 0.75s.

REDUCED: everything is static and the key words are lilac.

### 5.6 Selected work (signature section)

**A. Colour shift** (all breakpoints; this is cheap and is the core of the concept)
- For each `.work-item`: `ScrollTrigger.create({ trigger: item, start: "top 55%", end: "bottom 45%", onToggle: self => self.isActive && setTheme(slug) })`, plus one trigger on the section end (`bottom 60%`) that resets to ink.
- `setTheme` runs `gsap.to("#work", { "--w-bg": bg, "--w-fg": fg, "--w-muted": muted, "--w-accent": accent, duration: 0.6, ease: "power3.out", overwrite: true })`. Register the four properties with `@property` (syntax `<color>`) in CSS so they interpolate.
- This is not scrubbed: a time-based tween, so it is smooth even when the scroll is jerky.
- REDUCED: `duration: 0`.

**B. Media reveal (bracket open)**

| Element | Trigger | Lib | From → To | Dur | Ease |
|---|---|---|---|---|---|
| Browser frame | `top 80%`, once | GSAP | `clip-path: inset(0 50% 0 50% round 16px)` → `inset(0 0% 0 0% round 16px)`. Two lilac bracket strokes (absolutely positioned at the frame's horizontal centre) travel with the clip edges to x = ±50% of the width, then fade out over the last 0.2s | 1.0 | expo.out |
| Screenshot inside | same, from t=0 | GSAP | scale 1.15 → 1 | 1.2 | expo.out |
| Phone frame (desktop) | same, at t=0.35 | GSAP | yPercent 30 → 0, opacity 0 → 1, rotate 4° → 0 | 0.9 | expo.out |
| Text column (index, tags, title, summary, chips, links) | `top 75%`, once | GSAP; SplitText **lines** for the title | lines yPercent 100 → 0, the rest opacity/y 12 → 0 | 0.8 | expo.out |

**C. Depth (DESKTOP only)**
- The screenshot moves `yPercent: -6 → 6` inside its frame (the image is 112% tall, `object-position` top). ScrollTrigger `start: "top bottom"`, `end: "bottom top"`, `scrub: 0.6`.
- The phone frame moves `y: 60 → -60`, same trigger, `scrub: 0.8`.
- The large outline counter in the sticky column rolls (`yPercent` on a 01–04 strip) on each item's `onToggle`, 0.6s, expo.out.

**D. Hover (fine pointer)**
- Over the media, the cursor becomes a lilac 72px disc with the label `View` (§5.13). The screenshot scales 1 → 1.03 (600ms expo.out). The phone frame lifts y −8px.
- Focus-visible on the media link gives the same visual result plus a 2px lilac outline offset 4px.

**MOBILE:**
- **A** as specified.
- **B** with the clip open at 0.75s. The bracket strokes are kept (two small divs, transform only). No phone frame.
- **C** off entirely.
- **D** off.
- The text column reveals by lines (title) and a single fade (the rest), once.
- No sticky column (it is stacked).

REDUCED: no clip, scale or parallax; colours change instantly.

### 5.7 Toolkit

| Element | Trigger | Lib | From → To | Dur | Ease | Stagger |
|---|---|---|---|---|---|---|
| Group labels | `top 85%`, once | GSAP | opacity/y 8 → 0 | 0.6 | power3.out | 0.07 |
| Rows (per group) | `top 85%`, once | GSAP | row line scaleX 0 → 1, then icon scale 0.6 → 1 + opacity, name yPercent 100 → 0 (masked) | 0.8 | expo.out | 0.07 |
| Marquee | always running while in view | GSAP `horizontalLoop`-style tween on a duplicated track: `xPercent 0 → -50`, `repeat: -1`, linear, 28s | — | none | — |
| Marquee velocity (DESKTOP) | ScrollTrigger `onUpdate` | GSAP | `timeScale` = 1 + clamp(|velocity|/800, 0, 3), and direction follows the scroll direction. The track skews `skewX` = clamp(velocity/300, −6, 6) via `gsap.quickTo(track, "skewX", {duration: 0.4})`. Both settle back over 0.6s | — | power3.out | — |

MOBILE:
- Rows: the whole group fades/rises as one (no per-row stagger beyond 6).
- Marquee: **CSS animation only** (`@keyframes` translateX 0 → -50%, 34s linear infinite, `will-change: transform` on the track), paused via `animation-play-state` when offscreen (IntersectionObserver). No velocity or skew.

REDUCED: the marquee is static (first copy only, and the duplicate is removed from layout); rows are static.

### 5.8 Services

| Element | Trigger | Lib | From → To | Dur | Ease | Stagger |
|---|---|---|---|---|---|---|
| Row hairline | each row `top 90%`, once | GSAP | scaleX 0 → 1 | 0.9 | expo.out | — |
| Number | same | GSAP | yPercent 100 → 0 (masked) | 0.7 | expo.out | — |
| Title | same, +0.08 | SplitText lines, mask | yPercent 100 → 0 | 0.8 | expo.out | 0.08 |
| Description | same, +0.16 | GSAP | opacity 0 → 1, y 10 → 0 | 0.7 | power3.out | — |
| Hover | fine pointer | CSS | title translateX 12px, desc mute → bone, plus rotate 45° | 300ms | out-quart | — |

MOBILE: one tween per row (number, title and description fade and rise together, y 16 → 0, 0.6s), once.
REDUCED: static.

### 5.9 Contact and footer

| Element | Trigger | Lib | From → To | Dur | Ease |
|---|---|---|---|---|---|
| Paper panel | `top 90%` → `top 40%` | GSAP | DESKTOP: panel `yPercent 8 → 0`, **scrub: 0.6**, so the panel slides up over Services (the radius stays a static 32px) | scrub | none |
| Heading | `top 75%`, once | SplitText lines, mask | yPercent 100 → 0 | 0.9 | expo.out (stagger 0.08) |
| Email | +0.2 | GSAP | opacity 0 → 1, y 16 → 0 | 0.7 | power3.out |
| Form fields | `top 80%`, once | GSAP | opacity 0 → 1, y 16 → 0 | 0.6 | power3.out (stagger 0.07, max 5) |
| Copy button | click | Motion | label crossfade + y roll (`Copy` ↑ out, `Copied ✓` ↑ in), 250ms; revert after 2s | — | out-quart |
| Submit states | state change | Motion | label roll as above. The success panel replaces the form with an opacity + y 12 → 0 crossfade (`AnimatePresence mode="wait"`, 300ms). Focus moves to the success heading | — | — |
| Footer wordmark | `top bottom` → `bottom bottom` | GSAP | DESKTOP: wordmark `yPercent 40 → 0`, **scrub: 0.6** | scrub | none |
| Footer columns | `top 90%`, once | GSAP | opacity/y 12 → 0 | 0.6 | power3.out (stagger 0.07) |

MOBILE: the panel has no scrub (static). The wordmark is one-shot `yPercent 30 → 0`, 0.8s. The other items as listed × 0.75.
REDUCED: static. The form state change is an instant swap with focus management intact.

### 5.10 Mobile menu (Framer Motion)

- Panel: `initial {opacity: 0, y: "-4%"}` → `animate {opacity: 1, y: 0}`, duration 0.35s, `ease: [0.16, 1, 0.3, 1]`. Exit: `{opacity: 0, y: "-2%"}`, 0.2s. No clip-path (cheaper and more predictable on iOS Safari).
- Links: variants with `staggerChildren: 0.05, delayChildren: 0.08`. Each link goes `y: 24 → 0, opacity: 0 → 1`, 0.45s, expo.out. The index numerals follow 0.04s later.
- Button icon: two lines rotate to an × (`rotate ±45`, `y` to the centre), 0.3s. The label crossfades "Menu" ↔ "Close".
- The panel is interactive from frame 1 (`pointer-events: auto` immediately; nothing waits for `onAnimationComplete`).
- REDUCED: opacity only, 0.15s, no stagger.

### 5.11 Page transitions (home ↔ case, case ↔ case)

**Mechanism.** `<TransitionLink>` wraps `next/link` for internal routes.
1. On click (no modifier keys, same origin), it `preventDefault`s, calls `router.prefetch(href)`, and plays the **cover**.
2. In the cover's `onComplete` it calls `router.push(href, { scroll: false })`.
3. `app/template.tsx` mounts `<PageEnter>` on every navigation. That component scrolls to the top instantly (`lenis.scrollTo(0, {immediate: true})` or `window.scrollTo(0, 0)`), kills and rebuilds ScrollTriggers (`ScrollTrigger.refresh()` after the next frame), and plays the **reveal**.
4. Browser back/forward plays only the reveal.

**Transition layer** (`<TransitionLayer>` in the layout, fixed, `z-index: 120`, `pointer-events: none` except while covering, `aria-hidden`):
- **Cover (DESKTOP):**
  - Two lilac panels (left and right halves, each 50vw × 100svh) start off-screen at `xPercent: -100` and `+100` and close to the centre (`xPercent: 0`). 0.55s, `power4.inOut`. They meet like `< >` closing.
  - A mono label with the destination title (`LUMEN ATELIER`, or `HOME`) fades in at the seam, ink on lilac, 0.2s at t=0.35.
- **Reveal (DESKTOP):** the panels part outward (`xPercent → ∓100`), 0.6s, `power4.inOut`, with a 0.1s delay after the new page's first paint. New page content enters with its own section intro (case hero lines rise, as in §5.12).
- **MOBILE:** a **single** full-screen lilac panel goes `yPercent: 100 → 0` (cover, 0.45s) then `0 → -100` (reveal, 0.5s), `power4.inOut`. No label. One transform per phase.
- **REDUCED:** no panels. The old page content fades opacity 1 → 0 (150ms), then the new page fades 0 → 1 (150ms).
- **Failsafe:** if the route hasn't committed 2.5s after the cover, play the reveal anyway.
- **Focus:** after the reveal, move focus to the new page's `<h1>` (`tabIndex={-1}`) and announce the page title through an `aria-live="polite"` region.

### 5.12 Case study page

| Element | Trigger | Lib | From → To | Dur | Ease | Stagger |
|---|---|---|---|---|---|---|
| Hero mono row | page enter | GSAP | opacity/y 10 → 0 | 0.6 | power3.out | — |
| Title | page enter +0.1 | SplitText DESKTOP: chars from the centre, masked; MOBILE: lines | yPercent 110 → 0 | 1.1 / 0.8 | expo.out | 0.025 chars / 0.08 lines |
| Summary + meta | +0.4 | GSAP | opacity/y 12 → 0 | 0.7 | power3.out | 0.07 |
| Hero frame | +0.5 | GSAP | bracket open clip (as §5.6B), scale 1.1 → 1 | 1.0 | expo.out | — |
| Overview / Challenge / Approach | `top 80%`, once | SplitText lines, mask (lead); fade/rise (body) | yPercent 100 → 0 | 0.9 | expo.out | 0.08 |
| Scroll-through (DESKTOP) | `start: "top 15%"`, `end: "+=" + (imgH - frameH)`, **pin: the frame's section (it is exactly frame height + padding, so not tall content)**, `scrub: 0.8` | GSAP | `full.webp` moves y 0 → −(imgH − frameH). A mono progress readout `SCROLL 00–100%` at the frame's corner updates via `onUpdate` (textContent, throttled to integer changes) | scrub | none | — |
| Scroll-through (MOBILE) | — | — | **No pin, no scrub.** Static top crop + `View full page ↗` link. One-shot bracket clip open at `top 85%` | 0.75 | expo.out | — |
| NOCTURNE gallery | `top 80%`, once | GSAP | each frame bracket open, 0.12 apart | 1.0 | expo.out | 0.12 |
| Phone showcase | `top 80%`, once | GSAP | DESKTOP: y 80 → 0, rotate −4° → 0 + scrub parallax `y: 40 → -40` (`scrub: 0.6`); MOBILE: one-shot y 40 → 0 | 1.0 | expo.out | — |
| Motion highlight rows | each `top 88%`, once | GSAP | line scaleX, then number/title/desc rise (masked) and tag pill scale 0.8 → 1 | 0.8 | expo.out | 0.06 |
| Palette swatches | `top 85%`, once | GSAP | DESKTOP: `clip-path inset(100% 0 0 0) → inset(0)` per swatch; MOBILE: opacity/y | 0.8 | expo.out | 0.07 |
| Stack pills | `top 90%`, once | GSAP | opacity, y 8 → 0 | 0.5 | power3.out | 0.04 (max 10, then the rest together) |
| NextProject | hover (fine pointer) | GSAP | title x 0 → 24px; peek image `clip inset(0 0 0 30%) → inset(0)`, scale 1.08 → 1 | 0.6 | expo.out | — |
| NextProject entrance | `top 80%`, once | GSAP | background colour block `scaleY 0 → 1` (origin bottom) then title lines rise | 0.9 | power4.inOut / expo.out | — |

REDUCED: everything is static. Scroll-through shows the top crop and the link (as on mobile).

### 5.13 Cursor and magnetism (fine pointer and motion allowed only)

- `<Cursor>` is mounted only if `matchMedia("(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)")`.
- An 8px lilac dot follows with `gsap.quickTo(x/y, {duration: 0.35, ease: "power3.out"})`.
- States, set via `data-cursor` on targets:
  - `link`: the dot grows to a 36px outlined ring.
  - `view`: a 72px lilac disc with ink mono `VIEW` (work media) or `NEXT` (NextProject).
  - `hidden`: over form inputs.
- State changes are Motion `animate` on scale and opacity, 0.3s spring. **No `mix-blend-mode`.**
- The native cursor stays visible everywhere except over `view` targets (`cursor: none` only there) so usability never depends on JS.
- **Magnetic** (`useMagnetic`): applies to `Let's talk`, `Send message`, `See selected work` and the footer `Back to top`.
  - Inside a radius of 1.4× the element size, translate the element toward the pointer by 30% of the offset and its label by 15%, via `quickTo` (0.4s, power3.out).
  - On leave, return with `elastic.out(1, 0.5)`, 0.8s.
  - Mobile and reduced: off.

### 5.14 Performance guardrails for the ANIMATION agent
- One `gsap.matchMedia()` per section hook with the conditions `{ desktop: MQ.desktop, mobile: MQ.mobile, reduce: MQ.reduce }`. Branch inside. Always revert on unmount (`useGSAP` handles this).
- SplitText: create inside matchMedia, call `split.revert()` on revert, use `autoSplit: true` with `onSplit` for responsive re-splits, and set `aria: "auto"`.
- Never animate `width`, `height`, `top`, `left`, `filter` or `box-shadow`.
- Pause the marquee and the scroll cue when offscreen (ScrollTrigger `onToggle` / IntersectionObserver).
- `ScrollTrigger.refresh()` after fonts load and after work images decode. Use `invalidateOnRefresh: true` for any value computed from size (bracket offsets, scroll-through distance).
- Test with Chrome DevTools at CPU 4× and a 390×844 touch profile. Any long task over 50ms during scroll, or under 55fps sustained in the Performance panel, is a bug.

---

## 6. Components, content and file structure

### 6.1 Component inventory

| Component | Kind | Props / notes |
|---|---|---|
| `SiteHeader` | client | `nav: NavItem[]`, owns `menuOpen` state, hide/show, active section |
| `MobileMenu` | client | `open`, `onClose`, `nav`, `contact`; portal, focus trap, inert, Lenis stop |
| `SiteFooter` | server | `person`, `contact`, `social` |
| `SkipLink` | server | — |
| `Logo` | server | `variant: "light" \| "dark"`, `priority` |
| `SectionLabel` | server | `index`, `title`, `meta?` |
| `OutlineHeading` | server | `text`, `as?: "h2"`, renders the fill and outline copies with `data-anim="heading"` |
| `Bracket` | server | `side: "open" \| "close"`, `className`; SVG stroke |
| `Button` | server | `href \| onClick`, `variant: "primary" \| "outline" \| "text"`, `size`, `icon?`, `magnetic?` (adds `data-magnetic`) |
| `TransitionLink` | client | `href`, `label` (shown in the transition), passthrough |
| `Hero` | server | `person`, `hero` |
| `About` | server | `person`, `about` |
| `Work` / `WorkItem` | server | `projects`; `WorkItem` gets `project`, `index`, `priority?` |
| `BrowserFrame` | server | `url?`, `children`, `tone?: "auto"` (uses `--w-fg`) |
| `PhoneFrame` | server | `children`, `width` |
| `ProjectMedia` | server | `image: Img`, `sizes`, `priority?`; wraps `next/image` with fixed aspect, blur placeholder, and `data-anim="media"` |
| `Toolkit` | server | `toolkit` |
| `Marquee` | client | `items: string[]`; GSAP on desktop, CSS on mobile |
| `TechIcon` | server | `name: TechKey` |
| `Services` | server | `services` |
| `Contact` | server | `contact` + renders `ContactForm` and `CopyEmail` |
| `ContactForm` | client | `endpoint`; validation, states, honeypot |
| `CopyEmail` | client | `email` |
| `CaseStudy` (+ `CaseHero`, `CaseSection`, `ScrollThrough`, `MobileShowcase`, `MotionHighlights`, `PaletteStrip`, `StackList`, `CaseLinks`, `NextProject`) | server | `project`, `next` |
| `Preloader` | client | — |
| `Cursor` | client | — |
| `MotionRoot` | client | Lenis, ScrollTrigger config, `MotionConfig`, `TransitionLayer` |
| `TransitionLayer` / `PageEnter` | client | see §5.11 |

### 6.2 Single content file: `src/content/site.ts`

All copy, links and media live here (typed in `src/content/types.ts`). **`src/data/data.tsx` is deleted**: its services move here verbatim and its SVGs move to `components/icons/tech.tsx`.

```ts
// src/content/types.ts
export type Img = { src: string; width: number; height: number; alt: string; blurDataURL?: string };
export type Link = { label: string; href: string };
export type TechKey = "html" | "css" | "javascript" | "typescript" | "react" | "nextjs" | "tailwind" | "sanity" | "gsap" | "framer" | "lenis";

export type Project = {
  slug: "lumen-atelier" | "kodo-coffee" | "nocturne-festival" | "vanta-ev";
  index: "01" | "02" | "03" | "04";
  title: string;            // display casing: "Lumen Atelier", "Kōdo Coffee", "NOCTURNE", "VANTA"
  category: string; year: string; type: "Concept project";
  summary: string; intro: string; challenge: string; approach: string; mobileNote: string;
  highlights: { title: string; body: string; tag: string }[];   // exactly 4
  stack: string[]; fonts: string;
  palette: { bg: string; fg: string; muted: string; accent: string; accentText: string; swatches: [string, string, string, string] };
  links: { live: string; source: string };
  media: { desktop: Img; mobile: Img; full?: Img; gallery?: Img[] };  // full: lumen/kodo/vanta; gallery: nocturne (lineup, tickets)
};

export type Site = {
  person: {
    name: "Makary Yasser"; brand: "MAKEND"; role: "Front-end developer";
    tagline: string; intro: string; portrait: Img;
    location: string | null;      // null — not stated in repo
    availability: string | null;  // null — not stated in repo
  };
  nav: Link[];
  hero: { eyebrow: string; meta: { label: string; value: string }[]; ctas: { primary: Link; secondary: Link } };
  about: { heading: string; lead: string; leadKeywords: string[]; body: string; facts: { label: string; value: string }[] };
  work: { heading: string; intro: string; meta: string };
  toolkit: { heading: string; groups: { label: string; items: { name: string; icon: TechKey }[] }[]; marquee: string[] };
  services: { heading: string; meta: string; items: { id: number; title: string; description: string }[] };
  contact: {
    heading: string; emailPrimary: "makarydev19@gmail.com"; emailSecondary: "makaryasser23@gmail.com";
    phone: { display: "+20 155 594 4812"; href: "tel:+201555944812" };
    formEndpoint: "https://formspree.io/f/mrbqvdzj";
    messages: { success: string; error: string; copied: string };
  };
  social: { github: "https://github.com/makarydev19"; instagram: "https://www.instagram.com/makarryyy/"; linkedin: string | null };
  meta: { title: string; description: string; url: string };   // url from NEXT_PUBLIC_SITE_URL
};

// src/content/site.ts
export const site: Site = { /* every string from §3, verbatim */ };
export const projects: Project[] = [ /* the 4 entries from §3.3, in order 01–04 */ ];
export const getProject = (slug: string) => projects.find(p => p.slug === slug);
export const getNext = (slug: string) => projects[(projects.findIndex(p => p.slug === slug) + 1) % projects.length];
```

### 6.3 File structure

```
public/
  brand/            makend-light.png, makend-dark.png, portrait.webp
  projects/
    lumen-atelier/      desktop.webp, mobile.webp, full.webp
    kodo-coffee/        desktop.webp, mobile.webp, full.webp
    nocturne-festival/  desktop.webp, mobile.webp, lineup.webp, tickets.webp
    vanta-ev/           desktop.webp, mobile.webp, full.webp
scripts/
  prepare-media.mjs  (sharp: converts /home/user/portfolio/0n-*/screenshots → public/projects, trims logos, writes blur data to src/content/blur.json)
src/
  app/
    layout.tsx       fonts, metadata, head boot script (preloader + intro gates), MotionRoot, SkipLink, SiteHeader, SiteFooter
    template.tsx     <PageEnter>{children}</PageEnter>
    page.tsx         Hero · About · Work · Toolkit · Services · Contact
    work/[slug]/page.tsx   generateStaticParams, generateMetadata, <CaseStudy>
    not-found.tsx
    globals.css      @theme tokens, @property --w-*, .grid-site, base, reduced-motion CSS
    fonts.ts
    icon.png, apple-icon.png, opengraph-image.tsx
  animations/
    gsap.ts          register plugins, config, MQ
    MotionRoot.tsx   SmoothScroll (Lenis) + MotionConfig + TransitionLayer
    SmoothScroll.tsx
    TransitionLayer.tsx, PageEnter.tsx, TransitionLink.tsx
    Preloader.tsx, Cursor.tsx, useMagnetic.ts
    useHeroIntro.ts, useHeadingReveal.ts, useAbout.ts, useWork.ts, useToolkit.ts,
    useServices.ts, useContact.ts, useFooter.ts, useCaseStudy.ts, useHeader.ts
  components/
    layout/   SiteHeader, MobileMenu, SiteFooter, SkipLink, Logo
    sections/ Hero, About, Work, WorkItem, Toolkit, Services, Contact
    case/     CaseStudy, CaseHero, CaseSection, ScrollThrough, MobileShowcase, MotionHighlights, PaletteStrip, StackList, CaseLinks, NextProject
    media/    ProjectMedia, BrowserFrame, PhoneFrame
    ui/       Button, SectionLabel, OutlineHeading, Bracket, Marquee, ContactForm, CopyEmail, Chip
    icons/    tech.tsx, arrows.tsx
  content/    site.ts, types.ts, blur.json
  lib/        motion.ts, cn.ts
```

Path alias: `@/*` → `src/*` (v1 used `@/src/...`; fix all imports).

### 6.4 Delete from v1

- **Files:** `src/data/data.tsx` (after moving services and icons), `src/types/item.ts`, `src/hooks/useWindowSize.tsx`, `src/components/ui/{floating-navbar,spotlight,Heading,Button,Form,OrbitingCircles,Reveal,TextAnimate,index}.tsx`, `src/components/sections/*` (rebuilt), `src/components/layout/{Header,Footer}.tsx` (rebuilt), `src/components/Toast/Toast.tsx`, `src/lib/utils.ts` (becomes `lib/cn.ts`).
- **Public:** `public/assets/` (all MCC, Patron and Farsha images), `public/Makary_Yasser_A_photo-realistic_…removebg-preview.png`. After the script runs: `public/pp.png`, `public/logo.png` and `public/myLogo.png` move to `public/brand/` (keep the originals in `scripts/source/` if the script needs them).
- **CSS:** orbit keyframes, spotlight gradients, `.bg-grid`, the Poppins `@font-face` (the file doesn't exist), `--text-superbig`, and the custom webkit scrollbar (keep the native one; it is mobile-safe).
- **Dependencies to remove:** `@lottiefiles/dotlottie-react`, `@tabler/icons-react`, `react-icons`, `react-hot-toast`.
- **Dependencies to add:** `gsap`, `@gsap/react`, `lenis`, `clsx`, `tailwind-merge` (already present), and as dev dependencies `sharp`, `@playwright/test`.
- **Upgrade:** `next` to 16, `eslint-config-next` to match. Rename `package.json` `name` to `makend-portfolio`.
- **Config:** remove `.eslintrc.js` (keep the flat `eslint.config.mjs`) and the `flaticon` image pattern. Replace `README.md` with a project README (QA writes it).

---

## 7. Accessibility and performance budget

### 7.1 Accessibility (WCAG 2.1 AA)
- **Landmarks:** `header`, `nav[aria-label="Primary"]`, `main#main`, `footer`. One `h1` per page (the home `h1` is the name plus a visually hidden role; on case pages it is the project title). Sections use `aria-labelledby` pointing to their heading.
- **Split text:** SplitText `aria: "auto"`. OutlineHeading's outline copy is `aria-hidden`. Marquee duplicates and decorative brackets and wordmarks are `aria-hidden`.
- **Focus:** visible on every control: `outline: 2px solid var(--color-lilac); outline-offset: 3px` on ink, and `--color-lilac-ink` on paper. In Work, the outline uses `--w-accent`, which passes ≥ 3:1 against every project bg.
- **Keyboard:** logical tab order; the cursor-based "View" has an equivalent (the whole media is a link). The menu traps focus, closes on Esc and restores focus. After a route change, focus goes to the `h1`.
- **Forms:** visible labels, `aria-invalid`, errors via `aria-describedby`, `role="status"` for success and `role="alert"` for errors, `autocomplete` on all fields.
- **Motion:** full `prefers-reduced-motion` support (§5.0). There are no autoplaying videos. The marquee can be paused: it pauses on hover or focus, and is static when reduced.
- **Targets:** ≥ 44×44 CSS px. Inputs use a 16px font (no iOS zoom).
- **Images:** descriptive alts from `site.ts`. Phone and browser frames are decorative.
- **External links:** `target="_blank" rel="noopener noreferrer"` with a visually hidden "(opens in a new tab)".
- **Language:** `lang="en"`. The Japanese `鼓動` in the Kōdo copy is wrapped in `<span lang="ja">`.

### 7.2 Performance budget (verified by QA on a production build)

| Metric | Budget | How |
|---|---|---|
| LCP, home | ≤ 2.0s on "Slow 4G / mid phone" Lighthouse mobile | The LCP is the hero `h1` **text** (no hero image). The preloader never delays HTML paint, and the intro hide class keeps `opacity` at no less than 0.01 (not `visibility: hidden`) |
| LCP, case | ≤ 2.5s | `priority` desktop screenshot, AVIF/WebP via next/image, `sizes` set |
| CLS | 0.00 (≤ 0.02 hard limit) | width/height on every image, `next/font` with `adjustFontFallback`, ghost layout for counters, reserved aspect ratios |
| INP | ≤ 150ms | The menu toggle does no heavy work: state flip + Motion |
| TBT | ≤ 150ms | Client components are only the motion islands. Sections stay server-rendered |
| First-load JS, `/` | ≤ 190 KB gzip | GSAP core + ScrollTrigger + SplitText ≈ 45 KB. Motion via `LazyMotion` + `domAnimation` + `m.*` components ≈ 20 KB. Lenis ≈ 4 KB. `Cursor` and `Preloader` are `next/dynamic` with `ssr: false` and load only when their media query matches |
| Fonts | ≤ 3 files preloaded, ≤ 120 KB | Archivo variable (latin), Geist variable (latin) preloaded. Geist Mono `preload: false`. All `display: swap` |
| Images on home (initial viewport) | ≤ 60 KB | Only the trimmed logo above the fold. Work images are lazy |
| Total home transfer (full scroll) | ≤ 2.0 MB | 4 × desktop + 4 × mobile WebP/AVIF at the given `sizes` |
| Lighthouse (mobile) | Perf ≥ 90, A11y 100, Best Practices 100, SEO 100 | QA records the measured values in the README |
| Frame rate | 60fps desktop. ≥ 55fps sustained on a mid phone (Moto G Power / Pixel 6a class, or DevTools CPU 4×) during scroll through Work and Toolkit, with no long tasks over 50ms while scrolling | §5.0 mobile rules |
| Hydration | No hydration mismatch warnings (no `Math.random`, `Date` or `window` reads during render) | — |

### 7.3 QA acceptance checklist
1. `npm run build` and `npm run lint` are clean. All 4 case routes are statically prerendered.
2. Playwright at 1440×900 and 390×844 (iPhone 13 and Pixel 7 profiles): no horizontal overflow, no console errors, screenshots of home and each case page.
3. **Mobile menu tap test:** tap opens it 10/10 times, including tapping during the header hide/show animation and immediately after page load. Tapping a link navigates and closes it. Esc closes it. Focus returns to the trigger.
4. Reduced-motion emulation: all content is visible and nothing pins or moves except fades ≤ 200ms.
5. JS disabled: all content is visible and links work.
6. Contact form: required-field errors, a successful submission to Formspree (one real test message, labelled "QA test"), and an error state (offline).
7. Every external link resolves (4 live URLs and 4 GitHub repos).
8. Lighthouse mobile on the production preview meets §7.2. Record the numbers.
9. Real-device spot check (or BrowserStack) on iOS Safari and Android Chrome: smooth scroll through Work, colour shift visible, no jank on the bracket reveals.
