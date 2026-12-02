/**
 * Single content file (DESIGN.md §6.2). Every string, link and image on the site lives here.
 * Personal facts come only from the v1 repo; anything unknown is `null` and hidden by the UI.
 */
import blur from './blur.json';
import type { Img, Project, ProjectSlug, Site } from './types';

type MediaEntry = { width: number; height: number; blurDataURL?: string };
type ProjectBlur = {
  desktop: MediaEntry;
  mobile?: MediaEntry;
  mobileSecondary?: MediaEntry;
  full?: MediaEntry;
  gallery?: Record<string, MediaEntry>;
};
const media = blur.projects as Record<ProjectSlug, ProjectBlur>;

const img = (slug: ProjectSlug, file: string, entry: MediaEntry, alt: string): Img => ({
  src: `/projects/${slug}/${file}.webp`,
  width: entry.width,
  height: entry.height,
  alt,
  ...(entry.blurDataURL ? { blurDataURL: entry.blurDataURL } : {}),
});

function projectMedia(
  slug: ProjectSlug,
  title: string,
  desktopAlt: string,
  mobileAlt: string | null,
  gallery?: { file: string; alt: string; caption: string }[],
  mobileSecondaryAlt?: string,
): Project['media'] {
  const m = media[slug];
  return {
    desktop: img(slug, 'desktop', m.desktop, `${title} homepage on desktop: ${desktopAlt}`),
    ...(m.mobile && mobileAlt ? { mobile: img(slug, 'mobile', m.mobile, `${title} homepage on a phone: ${mobileAlt}`) } : {}),
    ...(m.mobileSecondary && mobileSecondaryAlt
      ? { mobileSecondary: img(slug, 'mobile-2', m.mobileSecondary, `${title} on a phone: ${mobileSecondaryAlt}`) }
      : {}),
    ...(m.full ? { full: img(slug, 'full', m.full, `Full-page capture of the ${title} site on desktop`) } : {}),
    ...(gallery && m.gallery
      ? {
          gallery: gallery.map(g => ({
            ...img(slug, g.file, m.gallery![g.file], g.alt),
            caption: g.caption,
          })),
        }
      : {}),
  };
}

export const site: Site = {
  person: {
    name: 'Makary Yasser',
    brand: 'MAKEND',
    role: 'Front-end developer',
    tagline: 'Transforming concepts into seamless user experiences.',
    intro: "Hi, I'm Makary, a Next.js developer building seamless, responsive and creative websites.",
    portrait: {
      src: '/brand/portrait.webp',
      width: blur.portrait.width,
      height: blur.portrait.height,
      alt: 'Portrait of Makary Yasser',
      blurDataURL: blur.portrait.blurDataURL,
    },
    // TODO(owner): replace scripts/source/pp.png with a ≥1000px portrait and re-run `npm run media`
    // to unlock a larger portrait treatment (the current source is 432×432).
    location: null,
    availability: null,
  },
  nav: [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    eyebrow: 'MAKEND — Portfolio 2026',
    meta: [
      { label: 'Role', value: 'Front-end developer' },
      { label: 'Stack', value: 'Next.js · React · TypeScript' },
      { label: 'Focus', value: 'Motion & performance' },
    ],
    ctas: {
      primary: { label: 'See selected work', href: '#work' },
      secondary: { label: 'Get in touch', href: '#contact' },
    },
  },
  about: {
    label: 'About',
    meta: 'Makary Yasser',
    heading: 'About me',
    lead: "I'm a front-end web developer specializing in fast, responsive and modern websites built with Next.js, React, Tailwind CSS and TypeScript.",
    leadKeywords: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
    body: "Lately I've been pushing the motion side: scroll-driven storytelling with GSAP and ScrollTrigger, interface physics with Framer Motion and smooth scrolling with Lenis, all tuned to stay smooth on real phones, accessible, and respectful of reduced-motion settings.",
    facts: [
      { label: 'Now', value: 'Building animated, high-performance marketing sites' },
      { label: 'Stack', value: 'Next.js · React · TypeScript · Tailwind CSS' },
      { label: 'Motion', value: 'GSAP · Framer Motion · Lenis' },
      { label: 'CMS', value: 'Sanity' },
    ],
    portraitCaption: 'Makary Yasser — Front-end developer',
  },
  work: {
    heading: 'Selected work',
    intro:
      'Two client websites, then five self-initiated sites in five different worlds. Each concept is a design and animation study, built end to end with Next.js, GSAP, Framer Motion and Lenis.',
    meta: 'Client & concept work · 7 projects',
  },
  toolkit: {
    heading: 'Toolkit',
    meta: 'What I build with',
    groups: [
      {
        label: 'Core',
        items: [
          { name: 'HTML', icon: 'html' },
          { name: 'CSS', icon: 'css' },
          { name: 'JavaScript', icon: 'javascript' },
          { name: 'TypeScript', icon: 'typescript' },
        ],
      },
      {
        label: 'Frameworks & styling',
        items: [
          { name: 'React', icon: 'react' },
          { name: 'Next.js', icon: 'nextjs' },
          { name: 'Tailwind CSS', icon: 'tailwind' },
          { name: 'Sanity', icon: 'sanity' },
        ],
      },
      {
        label: 'Motion',
        items: [
          { name: 'GSAP', icon: 'gsap' },
          { name: 'ScrollTrigger & SplitText', icon: 'gsap' },
          { name: 'Framer Motion', icon: 'framer' },
          { name: 'Lenis', icon: 'lenis' },
        ],
      },
    ],
    marquee: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Lenis', 'Sanity'],
  },
  services: {
    heading: 'Services',
    meta: 'For clients & teams',
    items: [
      {
        id: 1,
        title: 'Custom Website Development',
        description: 'Fully responsive, fast-loading websites built with modern frameworks like Next.js and React.',
      },
      {
        id: 2,
        title: 'UI/UX Design Integration',
        description:
          'Clean and intuitive interfaces styled using Tailwind CSS, with attention to detail and user experience.',
      },
      {
        id: 3,
        title: 'TypeScript/JavaScript Development',
        description:
          'Flexible development using either JavaScript or TypeScript for reliable and maintainable codebases.',
      },
      {
        id: 4,
        title: 'Smooth Animations',
        description: 'Enhanced user experience through modern and seamless animations.',
      },
      {
        id: 5,
        title: 'SEO Optimization',
        description: 'Built-in best practices for search engines to ensure visibility and ranking.',
      },
    ],
    proof: { label: 'See it in the work', href: '#work' },
  },
  contact: {
    heading: "Let's get in touch",
    meta: 'Say hello',
    metaAvailable: 'Open to projects & roles',
    emailPrimary: 'makarydev19@gmail.com',
    emailSecondary: 'makaryasser23@gmail.com',
    phone: { display: '+20 155 594 4812', href: 'tel:+201555944812' },
    formEndpoint: 'https://formspree.io/f/mrbqvdzj',
    messages: {
      success: "Message sent. Thanks, I'll get back to you soon.",
      error: "Couldn't send your message. Please try again, or email me directly at makarydev19@gmail.com.",
      copied: 'Email copied',
    },
  },
  social: {
    github: 'https://github.com/makarydev19',
    instagram: 'https://www.instagram.com/makarryyy/',
    // TODO(owner): add your LinkedIn profile URL here. The link stays hidden while this is null.
    linkedin: null,
  },
  meta: {
    title: 'Makary Yasser — Front-end Developer',
    description:
      'Makary Yasser is a Next.js developer building seamless, responsive and creative websites with React, TypeScript, Tailwind CSS, GSAP and Framer Motion.',
    // TODO(owner): set NEXT_PUBLIC_SITE_URL to the production domain (used for canonical + OG URLs).
    url:
      process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : 'http://localhost:3000'),
  },
};

export const projects: Project[] = [
  {
    slug: 'mcc',
    index: '01',
    title: 'MCC',
    category: 'Construction company',
    // TODO(owner): add the year once you confirm it; the UI hides a null year.
    year: null,
    type: 'Client project',
    role: 'Front-end development',
    host: 'mcc-egy.com',
    summary: 'The website of Modern Construction Company, an Egyptian contractor, with a project portfolio the team runs from its own CMS.',
    intro:
      'MCC (Modern Construction Company) is a construction contractor in Egypt. Its website presents the company, its services and a portfolio of projects across the country, from the New Administrative Capital to Sharm El-Sheikh, with a page for every project.',
    challenge:
      "A contractor's portfolio keeps growing, and every project carries its own sector, location, client, status, photos and scope of works. Hard-coding that would mean calling a developer for every new project.",
    approach:
      'I built the site with Next.js and TypeScript and mounted Sanity Studio inside the same app, so the team edits projects at /studio. A projects schema captures each project, and GROQ queries feed the project grid and the detail pages. In 2026 I redesigned it around the triangle in the MCC logo: bold Archivo headlines on a thin blueprint grid, photos that open through the triangle, and pages rendered on the server so search engines see real content. Visitors can filter by sector and location, search by project, client or city, page through the results and open a photo gallery for each project.',
    highlightsLabel: 'Build',
    highlights: [
      {
        title: 'Sanity Studio in the app',
        body: 'The CMS runs at /studio inside the Next.js app, with a schema for sector, location, client, status and scope of works. Pages refresh from it every 60 seconds.',
        tag: 'Sanity CMS',
      },
      {
        title: 'Filterable portfolio',
        body: 'Projects filter by sector and location, search by project, client or city, and page through a server-rendered grid. Unknown project URLs return a real 404.',
        tag: 'Filtering',
      },
      {
        title: 'Brand-led motion',
        body: 'A first-visit preloader draws the logo triangle, photos open through the same shape, and the projects gallery pins and scrolls sideways on desktop.',
        tag: 'GSAP',
      },
      {
        title: 'Light and dark themes',
        body: 'A toggle switches the whole site between light and dark and remembers the choice, carried over from the first version.',
        tag: 'Theming',
      },
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'GSAP', 'Framer Motion', 'Lenis', 'Sanity', 'EmailJS'],
    fonts: 'Archivo + Inter',
    palette: {
      bg: '#FAF9F6',
      fg: '#1C1C1C',
      muted: '#55534F',
      accent: '#C72124',
      accentText: '#C72124',
      swatches: ['#FAF9F6', '#1C1C1C', '#0D1215', '#C72124'],
    },
    links: { live: 'https://mcc-egy.com/', source: 'https://github.com/makarydev19/MCC' },
    media: projectMedia(
      'mcc',
      'MCC',
      'a dimmed photo of villas under construction behind the headline "From concept to completion, we craft your dreams into existence", with 20+ years, 15+ clients, 10+ cities and 200+ employees along the bottom.',
      'the hero headline and stats above the start of the "Who we are" section.',
      [
        {
          file: 'services',
          alt: 'MCC home page services list: "What we build" above numbered rows for concrete work, infrastructure, finishing, electro-mechanical and landscape works.',
          caption: 'Services: a numbered list with an explore link',
        },
        {
          file: 'solutions',
          alt: 'MCC services page hero in dark mode: "Comprehensive construction solutions" above a photo of a finished villa.',
          caption: 'Services page: dark theme',
        },
        {
          file: 'clients',
          alt: 'MCC clients section: "Trusted by world class companies" above a grid of client logos.',
          caption: 'Clients: logo wall',
        },
      ],
    ),
  },
  {
    slug: 'farsha-mountain-lounge',
    index: '02',
    title: 'Farsha Mountain Lounge',
    category: 'Cliffside lounge & beach',
    // Not stated by the client; the UI hides a null year.
    year: null,
    type: 'Client project',
    role: 'Design & front-end development',
    host: 'farsha-mountain-lounge.vercel.app',
    summary:
      'A cliffside lounge, bar and beach on the Red Sea, redesigned around one idea: the site follows the clock in Sharm, from sun to lanterns.',
    intro:
      'Farsha Mountain Lounge is a Bedouin-bohemian lounge, bar and beach on Um El-Sid Hill in Sharm El-Sheikh: a beach by day, and by night a cliff of terraces and caves lit by lanterns. I redesigned its website around the concept "From sun to lanterns" (من الشمس للفوانيس), in English and Arabic, under the venue\'s own slogan, إحنا أصل الحكاية ("We are the origin of the story").',
    challenge:
      'Farsha is really two places on one hill, a sunny beach and a lantern-lit cliff, and a site that shows only one misses half of it. It also had to work fully in English and Arabic, take guest reviews and contact messages, and carry a heavy library of photos and video (about 241 MB, with 42 MB of 4K hero video) without making a phone struggle.',
    approach:
      'The site follows the clock in Sharm El-Sheikh. From 06:00 to 17:59 it opens in Day, with sand, sea and the beach video. Otherwise it opens in Night, with cave black, amber lanterns and the cliff video. A lantern switch in the header flips it behind a navy curtain wipe. Scrolling the home page is a walk down the cliff, and the look is hand-made from the venue\'s own material: navy enamel plaques, the real logo artwork, wood texture, taped polaroids and flickering lanterns, set in Lalezar, Aref Ruqaa, Caveat Brush and Rubik. I cut the media from about 241 MB to about 41 MB, with each 4K hero video going from 42 MB to roughly 3–5 MB.',
    mobileNote:
      'On phones the gallery becomes a native swipe row and nothing pins, and the Arabic site at /ar mirrors the whole layout right to left. In an emulated phone test at 4× CPU slowdown, scrolling produced no long tasks and a median frame time of 16.7 ms.',
    highlightsLabel: 'Build',
    highlights: [
      {
        title: 'Day and Night by the clock',
        body: 'The mode follows the time in Sharm (06:00–17:59 is Day). A lantern switch flips it behind a navy curtain wipe and remembers the choice.',
        tag: 'Day / Night',
      },
      {
        title: 'A walk down the cliff',
        body: 'On desktop the gallery pins and walks sideways from daylight into lantern light. On phones it is a native swipe row.',
        tag: 'ScrollTrigger',
      },
      {
        title: 'English and Arabic',
        body: 'Every string has an English and an Arabic version. The Arabic site at /ar renders right to left, and the gallery reverses direction.',
        tag: 'Bilingual RTL',
      },
      {
        title: 'Reviews, contact and sign-in',
        body: 'Guest reviews are stored in Sanity and shown once approved, as an auto-advancing swipe carousel with a pause control. Hours and contact details live in a Site settings document, the contact form sends through EmailJS, and guests can sign in with Google.',
        tag: 'Sanity CMS',
      },
    ],
    stack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'GSAP',
      'ScrollTrigger',
      'SplitText',
      'Framer Motion',
      'Lenis',
      'Sanity',
      'EmailJS',
      'NextAuth',
    ],
    fonts: 'Lalezar + Aref Ruqaa + Caveat Brush + Rubik',
    palette: {
      bg: '#140806',
      fg: '#F6E7CF',
      muted: '#D9BFA0',
      accent: '#F2A93B',
      accentText: '#F2A93B',
      swatches: ['#140806', '#F2A93B', '#23306B', '#F3E9D7'],
    },
    links: {
      live: 'https://farsha-mountain-lounge.vercel.app',
      source: 'https://github.com/makarydev19/Farsha-Mountain-Lounge',
    },
    media: projectMedia(
      'farsha-mountain-lounge',
      'Farsha Mountain Lounge',
      'Night mode, with the Farsha logo, the slogan إحنا أصل الحكاية and "A whole cliff, lit by lanterns." over terraces full of lanterns.',
      'Night mode, with the Farsha logo, the slogan and "A whole cliff, lit by lanterns." above Find your way and Instagram buttons.',
      [
        {
          file: 'walk',
          alt: 'Farsha "Walk down" section: "From the sun to the lanterns." above a row of taped polaroids that goes from the sea at dusk to lanterns at night.',
          caption: 'Walk down: the gallery goes from daylight into lantern light',
        },
        {
          file: 'signs',
          alt: 'Farsha Mountain Lounge section in Night mode: a polaroid of a lantern-lit terrace beside navy enamel plaques with the seating rules.',
          caption: 'House rules on navy enamel plaques',
        },
        {
          file: 'story',
          alt: 'Farsha story section: the slogan إحنا أصل الحكاية in Ruqaa calligraphy, "We are the origin of the story." and a press clipping.',
          caption: 'The story, under the slogan in Ruqaa script',
        },
      ],
      'the Arabic site in Day mode, right to left, with the slogan and the beach behind it.',
    ),
  },
  {
    slug: 'kodo-coffee',
    index: '03',
    title: 'Kōdo Coffee',
    category: 'Coffee e-commerce',
    year: '2026',
    type: 'Concept project',
    role: 'Design & front-end development',
    host: 'kodo-coffee.vercel.app',
    summary: 'Coffee with a pulse: a product story for a roastery that runs on a heartbeat.',
    intro:
      'Kōdo (鼓動) is Japanese for "heartbeat", and this fictional Portland roastery\'s site runs on one. An ECG line traces the hero, the bag beats in time with it, and a scroll-driven story follows the beans from the roastery to three farms before handing over to a real shopping flow.',
    challenge:
      'Product storytelling pages often bury the buy button under scroll theatre. Kōdo needed narrative chapters for three origins and a working shop (roast scale, product grid, cart) without the two fighting each other.',
    approach:
      'One SVG coffee bag is the protagonist. It turns in 3D between pinned origin chapters while routes draw across a dot-matrix map. Commerce moments switch to Framer Motion springs (filtering, size controls, an add-to-bag dot that flies into the header) so they feel tactile and instant.',
    mobileNote: 'On phones the pinned origin story becomes stacked chapters under a sticky map strip.',
    highlightsLabel: 'Motion',
    highlights: [
      {
        title: 'Heartbeat hero',
        body: "The ECG draws in and the bag pulses lub-dub, timed to the wave's peaks measured from the path.",
        tag: 'DrawSVG',
      },
      {
        title: 'Pinned origin story',
        body: 'One scrubbed timeline turns the bag, rolls chapter copy and draws routes to Ethiopia, Colombia and Sumatra.',
        tag: 'ScrollTrigger',
      },
      {
        title: 'Roast scale',
        body: 'A native range input drives a MotionValue, so the bean darkens and morphs live and springs to the nearest stop.',
        tag: 'Motion values',
      },
      {
        title: 'Fly-to-cart',
        body: 'Add to bag launches a dot into the header badge, which wobbles and counts up as it lands.',
        tag: 'Springs',
      },
    ],
    stack: [
      'Next.js 16',
      'TypeScript',
      'Tailwind CSS 4',
      'GSAP',
      'ScrollTrigger',
      'SplitText',
      'DrawSVG',
      'MotionPath',
      'Framer Motion',
      'Lenis',
    ],
    fonts: 'Bricolage Grotesque + Instrument Sans + JetBrains Mono',
    palette: {
      bg: '#22130B',
      fg: '#F4EBDC',
      muted: '#CDBBA4',
      accent: '#FF5B1A',
      accentText: '#FF5B1A',
      swatches: ['#22130B', '#F4EBDC', '#E6C79C', '#FF5B1A'],
    },
    links: { live: 'https://kodo-coffee.vercel.app', source: 'https://github.com/makarydev19/kodo-coffee' },
    media: projectMedia(
      'kodo-coffee',
      'Kōdo Coffee',
      '"Coffee with a pulse." headline, an orange heartbeat line and a Heartbeat Espresso bag.',
      '"Coffee with a pulse." headline above a Heartbeat Espresso bag crossed by an orange heartbeat line.',
    ),
  },
  {
    slug: 'lumen-atelier',
    index: '04',
    title: 'Lumen Atelier',
    category: 'Architecture studio',
    year: '2026',
    type: 'Concept project',
    role: 'Design & front-end development',
    host: 'lumen-atelier-nu-nine.vercel.app',
    summary: 'A slow, light-filled site for an architecture studio, where every image opens like a window.',
    intro:
      'Lumen Atelier is a fictional architecture and interiors studio that designs with daylight. The site is paced like a walk through one of its buildings: warm plaster tones, deep shadow, one terracotta accent and heavy, expo-eased motion. Nothing bounces and nothing spins.',
    challenge:
      'Luxury studios live on imagery, but heavy galleries are slow and look generic. I wanted a sense of space and slowness without the site feeling sluggish, and type that carries as much atmosphere as the pictures. Every visual had to be original SVG, with no stock photography.',
    approach:
      'I paired Instrument Serif with Hanken Grotesk on a warm off-white and kept terracotta for the one word in each headline that matters. Every image sits in an arched frame that opens with a clip-path reveal. The archive runs on a pinned horizontal track on wider screens and falls back to a native scroll row on phones, so the page stays short and the gallery feels like a corridor.',
    mobileNote: 'On phones the horizontal pin becomes a native swipe row and the cursor effects switch off.',
    highlightsLabel: 'Motion',
    highlights: [
      {
        title: 'Preloader to curtain',
        body: 'A 00–100 counter holds until the fonts are ready, then the panel wipes away into the hero. It plays once per session.',
        tag: 'GSAP timeline',
      },
      {
        title: 'Arched window reveals',
        body: 'Arches open with a clip-path while the image settles from 1.25× scale, with inner parallax for depth.',
        tag: 'Clip-path',
      },
      {
        title: 'Word-by-word philosophy',
        body: 'The studio statement brightens word by word as you scroll, and the accent words warm to terracotta.',
        tag: 'SplitText',
      },
      {
        title: 'Pinned horizontal gallery',
        body: 'Vertical scroll drives five projects sideways, with a progress bar and a rolling 01–05 counter.',
        tag: 'Pin + scrub',
      },
    ],
    stack: ['Next.js 16', 'TypeScript', 'Tailwind CSS 4', 'GSAP', 'ScrollTrigger', 'SplitText', 'Framer Motion', 'Lenis'],
    fonts: 'Instrument Serif + Hanken Grotesk',
    palette: {
      bg: '#F3EEE6',
      fg: '#1C1A18',
      muted: '#5C564E',
      accent: '#B4532F',
      accentText: '#9A4426',
      swatches: ['#F3EEE6', '#E7DFD2', '#1C1A18', '#B4532F'],
    },
    links: {
      live: 'https://lumen-atelier-nu-nine.vercel.app',
      source: 'https://github.com/makarydev19/lumen-atelier',
    },
    media: projectMedia(
      'lumen-atelier',
      'Lumen Atelier',
      'serif headline "Rooms that hold the light." beside an arched window illustration.',
      'serif headline "Rooms that hold the light." above an arched window illustration.',
    ),
  },
  {
    slug: 'nocturne-festival',
    index: '05',
    title: 'NOCTURNE',
    category: 'Music festival',
    year: '2026',
    type: 'Concept project',
    role: 'Design & front-end development',
    host: 'nocturne-festival.vercel.app',
    summary: 'Three nights inside a power station: a loud, kinetic festival site that reacts to you.',
    intro:
      'NOCTURNE is a fictional three-night electronic festival inside a decommissioned power station. The site had to feel like the moment the lights cut and the bass drops, while still letting people scan the lineup, find the stages and buy tickets on a phone late at night.',
    challenge:
      'Festival sites must hype and inform at the same time. The risk was motion so aggressive it hurts readability, and a lineup people actually need to scan. Glitch effects also raise real flashing-safety concerns.',
    approach:
      "Motion follows the visitor's energy. Headlines decode like a corrupted broadcast, marquees lean into scroll speed, and hovering an artist spawns a generative poster that trails the cursor. Underneath, the lineup is a plain semantic list, nothing flashes more than three times a second, and a Pause motion toggle applies the reduced-motion version site-wide.",
    mobileNote:
      'On phones the signal field draws fewer lines at 30fps, ticket tiers become a snap carousel and the pinned panels become simple fade-ups.',
    highlightsLabel: 'Motion',
    highlights: [
      {
        title: 'Scramble hero',
        body: 'NOCTURNE rises from a mask while each character glitch-decodes, then the live countdown takes over.',
        tag: 'ScrambleText',
      },
      {
        title: 'Velocity marquees',
        body: 'Rotated ticker bands speed up, skew and reverse with your scroll direction.',
        tag: 'ScrollTrigger',
      },
      {
        title: 'Cursor posters',
        body: 'Each artist gets a deterministic generative poster that follows the pointer on a spring.',
        tag: 'Framer Motion',
      },
      {
        title: 'Route transitions',
        body: 'Five lime columns wipe up while the destination label decodes, then focus lands on the new heading.',
        tag: 'App Router',
      },
    ],
    stack: [
      'Next.js 16',
      'TypeScript',
      'Tailwind CSS 4',
      'GSAP',
      'ScrollTrigger',
      'SplitText',
      'ScrambleText',
      'Framer Motion',
      'Lenis',
      'Canvas',
    ],
    fonts: 'Big Shoulders Display + Space Grotesk + JetBrains Mono',
    palette: {
      bg: '#07070A',
      fg: '#EDEBF2',
      muted: '#8A8798',
      accent: '#C6FF1A',
      accentText: '#C6FF1A',
      swatches: ['#07070A', '#EDEBF2', '#7B3BFF', '#C6FF1A'],
    },
    links: {
      live: 'https://nocturne-festival.vercel.app',
      source: 'https://github.com/makarydev19/nocturne-festival',
    },
    media: projectMedia(
      'nocturne-festival',
      'NOCTURNE',
      'giant condensed NOCTURNE title over lime signal lines with a live countdown.',
      'condensed NOCTURNE title on a purple glow above a live countdown and a lime Get tickets button.',
      [
        {
          file: 'lineup',
          alt: 'NOCTURNE lineup page: a giant LINEUP title, night filter chips and a lime artist name with its generative poster beside the cursor.',
          caption: 'Lineup: cursor-following generative posters',
        },
        {
          file: 'tickets',
          alt: 'NOCTURNE tickets page: four ticket tiers from Night Pass to Nocturnal, with the Weekend pass highlighted in lime.',
          caption: 'Tickets: tilt cards with pointer glare',
        },
      ],
    ),
  },
  {
    slug: 'vanta-ev',
    index: '06',
    title: 'VANTA',
    category: 'Hypercar launch',
    year: '2026',
    type: 'Concept project',
    role: 'Design & front-end development',
    host: 'vanta-ev.vercel.app',
    summary: 'Drawn in darkness, defined by light: a launch site for an electric hypercar, built entirely in SVG.',
    intro:
      'VANTA is a fictional marque and UMBRA its first all-electric hypercar. The page works like a dark studio. You never see the car fully lit. Light sweeps across a black body, rim light picks out its edges, and cyan HUD lines trace its engineering as you scroll.',
    challenge:
      'Car launches usually lean on video and WebGL. Here every visual had to be SVG and CSS: crisp at any size, light to load, and still slow and expensive-feeling enough for a hypercar reveal.',
    approach:
      'I treated the page like a film. An ignition intro sweeps light across the name and reveals the car, specs count up over ghost copies so the layout never shifts, and the cockpit HUD draws in stage by stage. The configurator uses Framer Motion shared layout so swatches, spokes and price move as one system.',
    mobileNote: 'On phones the horizontal design track becomes a native, keyboard-scrollable row and nothing pins.',
    highlightsLabel: 'Motion',
    highlights: [
      {
        title: 'Ignition intro',
        body: 'The outline name rises char by char, a CSS @property light sweep crosses it, and the rim line draws in.',
        tag: 'SplitText',
      },
      {
        title: 'Instrumented specs',
        body: 'Counters roll over a ghost of their final value, and the power curve wipes in with clip-path.',
        tag: 'ScrollTrigger',
      },
      {
        title: 'Horizontal design track',
        body: 'Four engineering systems pin and slide sideways, each revealed through containerAnimation.',
        tag: 'Pin + scrub',
      },
      {
        title: 'Configurator',
        body: 'Shared layoutId rings, a char-staggered paint name and a spring-animated total.',
        tag: 'Layout animation',
      },
    ],
    stack: ['Next.js 16', 'TypeScript', 'Tailwind CSS 4', 'GSAP', 'ScrollTrigger', 'SplitText', 'Framer Motion', 'Lenis'],
    fonts: 'Michroma + Inter Tight + JetBrains Mono',
    palette: {
      bg: '#08090B',
      fg: '#EEF1F5',
      muted: '#8B93A0',
      accent: '#5CE1FF',
      accentText: '#5CE1FF',
      swatches: ['#08090B', '#171A1F', '#C3C9D2', '#5CE1FF'],
    },
    links: { live: 'https://vanta-ev.vercel.app', source: 'https://github.com/makarydev19/vanta-ev' },
    media: projectMedia(
      'vanta-ev',
      'VANTA',
      'outlined UMBRA wordmark over a dark hypercar silhouette with a cyan rim light.',
      'outlined UMBRA wordmark above a dark hypercar silhouette with a cyan rim light.',
    ),
  },
  {
    slug: 'index-portfolio',
    index: '07',
    title: 'INDEX',
    category: 'Developer portfolio',
    year: '2026',
    type: 'Concept project',
    role: 'Design & front-end development',
    host: 'index-portfolio-theta.vercel.app',
    summary: 'A typographic portfolio template that reads like a well-set catalogue, with a hover-preview work index and curtain page transitions.',
    intro:
      'INDEX is a front-end developer portfolio built as a reusable concept: one giant name, a work index, four case studies, an about page and a contact footer, all driven by a single content file. The identity is a placeholder ("Your Name"), so anyone can make it theirs. The look is Swiss and quiet: warm paper, near-black ink, one signal-red accent, hairline rules and a strict 12-column grid.',
    challenge:
      'A portfolio has to put the work first and still prove its author can build motion. The risk was a template that looks like every other dark, glowing developer site, or one whose effects get in the way of reading the case studies.',
    approach:
      "I let the typography carry the design and kept the motion precise and expo-eased. Headlines rise from masks and rules draw in. Every internal link runs through a curtain built with Framer Motion's AnimatePresence in template.tsx, which carries the destination's name and moves focus to the new heading. The covers are generated inline SVG, so the site loads no remote images.",
    mobileNote: 'On phones each work row shows its cover inline instead of the hover preview, and the menu opens full screen with a clip-wipe.',
    highlightsLabel: 'Motion',
    highlights: [
      {
        title: 'Counter preloader',
        body: 'A mono counter runs 00 to 100 and holds at 90 until the fonts are ready, then hands over to the hero intro. First visit only.',
        tag: 'GSAP timeline',
      },
      {
        title: 'Hover-preview work index',
        body: 'A floating cover follows the pointer on springs, tilts with its velocity and wipes between projects with a clip-path.',
        tag: 'Framer Motion',
      },
      {
        title: 'Curtain transitions',
        body: "An ink curtain, or the project's own colour, carries the destination's name across every route change.",
        tag: 'AnimatePresence',
      },
      {
        title: 'Scrubbed statement',
        body: 'The about statement pins while each word brightens as you scroll, with a live progress counter beside it.',
        tag: 'ScrollTrigger',
      },
    ],
    stack: ['Next.js 16', 'TypeScript', 'Tailwind CSS 4', 'GSAP', 'ScrollTrigger', 'SplitText', 'Framer Motion', 'Lenis'],
    fonts: 'Inter Tight + JetBrains Mono',
    palette: {
      bg: '#F2F1ED',
      fg: '#0D0D0D',
      muted: '#5E5D59',
      accent: '#FF3B14',
      accentText: '#C4240A',
      swatches: ['#F2F1ED', '#E4E2DC', '#0D0D0D', '#FF3B14'],
    },
    links: {
      live: 'https://index-portfolio-theta.vercel.app',
      source: 'https://github.com/makarydev19/index-portfolio',
    },
    media: projectMedia(
      'index-portfolio',
      'INDEX',
      'a giant "Your Name" placeholder above the statement "I build motion-led websites that load fast, read clearly and move with intent."',
      'the "Your Name" placeholder title above the statement and a menu button.',
      [
        {
          file: 'work',
          alt: 'INDEX work page: a two-column grid of project cards, one of them hovered.',
          caption: 'Work: a two-column grid of parallax cards',
        },
        {
          file: 'case',
          alt: 'INDEX case study page: the NOCTURNE case hero with its title, meta row and cover.',
          caption: 'Case study: hero with the cover frame',
        },
      ],
    ),
  },
];

export const getProject = (slug: string) => projects.find(p => p.slug === slug);
export const getNext = (slug: string) =>
  projects[(projects.findIndex(p => p.slug === slug) + 1) % projects.length];

export const logo = {
  light: { src: '/brand/makend-light.png', ...blur.makend_light },
  dark: { src: '/brand/makend-dark.png', ...blur.makend_dark },
};
