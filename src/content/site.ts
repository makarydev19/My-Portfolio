/**
 * Single content file (DESIGN.md §6.2). Every string, link and image on the site lives here.
 * Personal facts come only from the v1 repo; anything unknown is `null` and hidden by the UI.
 */
import blur from './blur.json';
import type { Img, Project, ProjectSlug, Site } from './types';

type MediaEntry = { width: number; height: number; blurDataURL?: string };
type ProjectBlur = {
  desktop: MediaEntry;
  mobile: MediaEntry;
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
  mobileAlt: string,
  gallery?: { file: string; alt: string; caption: string }[],
): Project['media'] {
  const m = media[slug];
  return {
    desktop: img(slug, 'desktop', m.desktop, `${title} homepage on desktop: ${desktopAlt}`),
    mobile: img(slug, 'mobile', m.mobile, `${title} homepage on a phone: ${mobileAlt}`),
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
      'Four self-initiated sites, four different worlds. Each one is a design and animation study, built end to end with Next.js, GSAP, Framer Motion and Lenis.',
    meta: '2026 · 4 concept projects',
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
    slug: 'lumen-atelier',
    index: '01',
    title: 'Lumen Atelier',
    category: 'Architecture studio',
    year: '2026',
    type: 'Concept project',
    host: 'lumen-atelier-nu-nine.vercel.app',
    summary: 'A slow, light-filled site for an architecture studio, where every image opens like a window.',
    intro:
      'Lumen Atelier is a fictional architecture and interiors studio that designs with daylight. The site is paced like a walk through one of its buildings: warm plaster tones, deep shadow, one terracotta accent and heavy, expo-eased motion. Nothing bounces and nothing spins.',
    challenge:
      'Luxury studios live on imagery, but heavy galleries are slow and look generic. I wanted a sense of space and slowness without the site feeling sluggish, and type that carries as much atmosphere as the pictures. Every visual had to be original SVG, with no stock photography.',
    approach:
      'I paired Instrument Serif with Hanken Grotesk on a warm off-white and kept terracotta for the one word in each headline that matters. Every image sits in an arched frame that opens with a clip-path reveal. The archive runs on a pinned horizontal track on wider screens and falls back to a native scroll row on phones, so the page stays short and the gallery feels like a corridor.',
    mobileNote: 'On phones the horizontal pin becomes a native swipe row and the cursor effects switch off.',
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
    slug: 'kodo-coffee',
    index: '02',
    title: 'Kōdo Coffee',
    category: 'Coffee e-commerce',
    year: '2026',
    type: 'Concept project',
    host: 'kodo-coffee.vercel.app',
    summary: 'Coffee with a pulse: a product story for a roastery that runs on a heartbeat.',
    intro:
      'Kōdo (鼓動) is Japanese for "heartbeat", and this fictional Portland roastery\'s site runs on one. An ECG line traces the hero, the bag beats in time with it, and a scroll-driven story follows the beans from the roastery to three farms before handing over to a real shopping flow.',
    challenge:
      'Product storytelling pages often bury the buy button under scroll theatre. Kōdo needed narrative chapters for three origins and a working shop (roast scale, product grid, cart) without the two fighting each other.',
    approach:
      'One SVG coffee bag is the protagonist. It turns in 3D between pinned origin chapters while routes draw across a dot-matrix map. Commerce moments switch to Framer Motion springs (filtering, size controls, an add-to-bag dot that flies into the header) so they feel tactile and instant.',
    mobileNote: 'On phones the pinned origin story becomes stacked chapters under a sticky map strip.',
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
    slug: 'nocturne-festival',
    index: '03',
    title: 'NOCTURNE',
    category: 'Music festival',
    year: '2026',
    type: 'Concept project',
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
    index: '04',
    title: 'VANTA',
    category: 'Hypercar launch',
    year: '2026',
    type: 'Concept project',
    host: 'vanta-ev.vercel.app',
    summary: 'Drawn in darkness, defined by light: a launch site for an electric hypercar, built entirely in SVG.',
    intro:
      'VANTA is a fictional marque and UMBRA its first all-electric hypercar. The page works like a dark studio. You never see the car fully lit. Light sweeps across a black body, rim light picks out its edges, and cyan HUD lines trace its engineering as you scroll.',
    challenge:
      'Car launches usually lean on video and WebGL. Here every visual had to be SVG and CSS: crisp at any size, light to load, and still slow and expensive-feeling enough for a hypercar reveal.',
    approach:
      'I treated the page like a film. An ignition intro sweeps light across the name and reveals the car, specs count up over ghost copies so the layout never shifts, and the cockpit HUD draws in stage by stage. The configurator uses Framer Motion shared layout so swatches, spokes and price move as one system.',
    mobileNote: 'On phones the horizontal design track becomes a native, keyboard-scrollable row and nothing pins.',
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
];

export const getProject = (slug: string) => projects.find(p => p.slug === slug);
export const getNext = (slug: string) =>
  projects[(projects.findIndex(p => p.slug === slug) + 1) % projects.length];

export const logo = {
  light: { src: '/brand/makend-light.png', ...blur.makend_light },
  dark: { src: '/brand/makend-dark.png', ...blur.makend_dark },
};
