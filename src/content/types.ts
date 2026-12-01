export type Img = { src: string; width: number; height: number; alt: string; blurDataURL?: string };
export type Link = { label: string; href: string };
export type TechKey =
  | 'html'
  | 'css'
  | 'javascript'
  | 'typescript'
  | 'react'
  | 'nextjs'
  | 'tailwind'
  | 'sanity'
  | 'gsap'
  | 'framer'
  | 'lenis';

export type ProjectSlug =
  | 'mcc'
  | 'farsha-mountain-lounge'
  | 'lumen-atelier'
  | 'kodo-coffee'
  | 'nocturne-festival'
  | 'vanta-ev'
  | 'index-portfolio';

export type Project = {
  slug: ProjectSlug;
  /** Two-digit position in the list: "01"…"07". */
  index: string;
  /** Display casing: "MCC", "Farsha Mountain Lounge", "Kōdo Coffee", "Lumen Atelier", "NOCTURNE", "VANTA", "INDEX". */
  title: string;
  category: string;
  /** null: not stated anywhere verifiable; hidden by the UI. */
  year: string | null;
  type: 'Concept project' | 'Client project';
  /** Case hero "Role" cell. */
  role: string;
  /** Host shown in the browser-frame chrome bar. */
  host: string;
  summary: string;
  intro: string;
  challenge: string;
  approach: string;
  /** Shown with the phone capture; omitted when there is no phone capture. */
  mobileNote?: string;
  /** Label of the highlights list: "Motion" for the concept sites, "Build" for client work. */
  highlightsLabel: string;
  /** Exactly 4. */
  highlights: { title: string; body: string; tag: string }[];
  stack: string[];
  fonts: string;
  palette: {
    bg: string;
    fg: string;
    muted: string;
    accent: string;
    accentText: string;
    swatches: [string, string, string, string];
  };
  links: { live: string; source: string };
  /**
   * full: lumen / kodo / vanta. gallery: nocturne, index, mcc, farsha. mobile: every project but mcc.
   * mobileSecondary: a second phone beside the first in "On mobile" (Farsha's Arabic site).
   */
  media: { desktop: Img; mobile?: Img; mobileSecondary?: Img; full?: Img; gallery?: (Img & { caption: string })[] };
};

export type Site = {
  person: {
    name: 'Makary Yasser';
    brand: 'MAKEND';
    role: 'Front-end developer';
    tagline: string;
    intro: string;
    portrait: Img;
    /** null: not stated in the repo. The UI hides null fields. */
    location: string | null;
    /** null: not stated in the repo. The UI hides null fields. */
    availability: string | null;
  };
  nav: Link[];
  hero: {
    eyebrow: string;
    meta: { label: string; value: string }[];
    ctas: { primary: Link; secondary: Link };
  };
  about: {
    label: string;
    meta: string;
    heading: string;
    lead: string;
    leadKeywords: string[];
    body: string;
    facts: { label: string; value: string }[];
    portraitCaption: string;
  };
  work: { heading: string; intro: string; meta: string };
  toolkit: {
    heading: string;
    meta: string;
    groups: { label: string; items: { name: string; icon: TechKey }[] }[];
    marquee: string[];
  };
  services: {
    heading: string;
    meta: string;
    items: { id: number; title: string; description: string }[];
    proof: Link;
  };
  contact: {
    heading: string;
    meta: string;
    metaAvailable: string;
    emailPrimary: 'makarydev19@gmail.com';
    emailSecondary: 'makaryasser23@gmail.com';
    phone: { display: '+20 155 594 4812'; href: 'tel:+201555944812' };
    formEndpoint: 'https://formspree.io/f/mrbqvdzj';
    messages: { success: string; error: string; copied: string };
  };
  social: {
    github: 'https://github.com/makarydev19';
    instagram: 'https://www.instagram.com/makarryyy/';
    linkedin: string | null;
  };
  meta: { title: string; description: string; url: string };
};
