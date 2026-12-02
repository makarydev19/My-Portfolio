#!/usr/bin/env node
/**
 * One-off media pipeline (DESIGN.md §4). Run with `npm run media`.
 *
 * - Converts the project screenshots into WebP under public/projects/<slug>/
 *   (the concept sites from SCREENSHOTS_DIR; MCC and Farsha from scripts/source/, see below)
 * - Trims the MAKEND logos into public/brand/
 * - Converts the portrait into public/brand/portrait.webp
 * - Renders the favicon set (app/icon.png, app/apple-icon.png) from the bracket geometry
 * - Writes tiny blur placeholders + true image sizes to src/content/blur.json
 *
 * Source screenshots live outside the repo (SCREENSHOTS_DIR, default /home/user/portfolio).
 * Outputs are committed; the PNG sources are not. The client projects are the exception: MCC's
 * redesign captures live in scripts/source/mcc/ and Farsha's re-shot heroes in scripts/source/farsha/.
 *
 * ONLY=<slug>[,<slug>] processes just those projects, skips the brand/favicon steps and merges
 * the result into the existing blur.json (so nothing else is re-encoded).
 */
import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = process.env.SCREENSHOTS_DIR ?? '/home/user/portfolio';
const out = (...p) => path.join(root, ...p);
// Farsha Mountain Lounge: the gallery shots come from its repo's screenshots/ (2x JPGs).
const FARSHA = process.env.FARSHA_SCREENSHOTS ?? '/home/user/farsha-mountain-lounge/screenshots';
const FARSHA_HERO = out('scripts', 'source', 'farsha');

// MCC: captures of the redesign, kept in the repo so the pipeline can be re-run.
const MCC = out('scripts', 'source', 'mcc');

const projects = [
  // Real client work: the 2026 redesign live on mcc-egy.com. 2x captures from the MCC repo's
  // screenshots/ (copied to scripts/source/mcc/). The phone capture joins the hero and the top
  // of "Who we are" at their section boundary so it fills the 19.5:9 phone frame.
  {
    slug: 'mcc',
    files: {
      desktop: path.join(MCC, 'desktop-home-hero.jpg'),
      mobile: path.join(MCC, 'mobile-home.jpg'),
      services: path.join(MCC, 'desktop-home-services.jpg'),
      solutions: path.join(MCC, 'desktop-services-hero.jpg'),
      clients: path.join(MCC, 'desktop-home-clients.jpg'),
    },
    gallery: ['services', 'solutions', 'clients'],
  },
  // Real client work. Hero captures (night, plus the Arabic day phone) were re-shot after the
  // frameless logo change; the gallery uses the repo's own screenshots.
  {
    slug: 'farsha-mountain-lounge',
    files: {
      desktop: path.join(FARSHA_HERO, 'desktop-night-hero.jpg'),
      mobile: path.join(FARSHA_HERO, 'mobile-night-hero.jpg'),
      mobileSecondary: path.join(FARSHA_HERO, 'mobile-day-ar-hero.jpg'),
      walk: path.join(FARSHA, 'desktop-gallery-middle.jpg'),
      signs: path.join(FARSHA, 'desktop-night-signs.jpg'),
      story: path.join(FARSHA, 'desktop-story.jpg'),
    },
    gallery: ['walk', 'signs', 'story'],
    mobileSecondary: true,
  },
  { slug: 'lumen-atelier', dir: '01-lumen-atelier', full: true },
  { slug: 'kodo-coffee', dir: '02-kodo-coffee', full: true },
  { slug: 'nocturne-festival', dir: '03-nocturne-festival', gallery: ['lineup', 'tickets'] },
  { slug: 'vanta-ev', dir: '04-vanta-ev', full: true },
  { slug: 'index-portfolio', dir: '05-index-portfolio', gallery: ['work', 'case'] },
];

const exists = p => access(p).then(() => true, () => false);

async function toWebp(input, output, { width, height, quality }) {
  let img = sharp(input, { limitInputPixels: false });
  if (width || height) img = img.resize({ width, height, fit: 'cover', position: 'top' });
  const info = await img.webp({ quality, effort: 6 }).toFile(output);
  console.log(`  ${path.relative(root, output)}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
  return { width: info.width, height: info.height };
}

async function blur(input) {
  const buf = await sharp(input).resize(16, 10, { fit: 'cover', position: 'top' }).webp({ quality: 50 }).toBuffer();
  return `data:image/webp;base64,${buf.toString('base64')}`;
}

const only = process.env.ONLY ? process.env.ONLY.split(',').map(s => s.trim()) : null;
const blurPath = out('src', 'content', 'blur.json');
const data = only ? JSON.parse(await readFile(blurPath, 'utf8')) : { projects: {}, portrait: null };
const built = {};

for (const p of projects) {
  if (only && !only.includes(p.slug)) continue;
  const shots = p.files ? null : path.join(SRC, p.dir, 'screenshots');
  if (shots && !(await exists(shots))) {
    console.warn(`! missing ${shots}, skipping ${p.slug}`);
    continue;
  }
  const src = name => p.files?.[name] ?? path.join(shots, `${name}.png`);
  console.log(p.slug);
  const dest = out('public', 'projects', p.slug);
  await mkdir(dest, { recursive: true });
  const entry = {};
  // Wide sources are resized to 2400×1500; smaller captures keep their native width.
  const frame = async (name, output) => {
    const input = src(name);
    const { width } = await sharp(input).metadata();
    const size = width >= 2400 ? { width: 2400, height: 1500 } : { width, height: Math.round((width * 10) / 16) };
    const info = await toWebp(input, output, { ...size, quality: 80 });
    info.blurDataURL = await blur(input);
    return info;
  };
  entry.desktop = await frame('desktop', path.join(dest, 'desktop.webp'));
  const phone = async name => {
    const info = await toWebp(src(name), path.join(dest, `${name.replace('mobileSecondary', 'mobile-2')}.webp`), { quality: 80 });
    info.blurDataURL = await blur(src(name));
    return info;
  };
  if (p.mobile !== false) entry.mobile = await phone('mobile');
  if (p.mobileSecondary) entry.mobileSecondary = await phone('mobileSecondary');
  if (p.full) {
    entry.full = await toWebp(path.join(shots, 'full-desktop.png'), path.join(dest, 'full.webp'), { width: 1440, quality: 72 });
  }
  if (p.gallery) {
    entry.gallery = {};
    for (const g of p.gallery) {
      entry.gallery[g] = await frame(g, path.join(dest, `${g}.webp`));
    }
  }
  built[p.slug] = entry;
}

// Keep blur.json in the order of the list above.
const prev = data.projects;
data.projects = {};
for (const p of projects) {
  const entry = built[p.slug] ?? prev[p.slug];
  if (entry) data.projects[p.slug] = entry;
}

if (only) {
  await writeFile(blurPath, JSON.stringify(data, null, 2) + '\n');
  console.log(`wrote src/content/blur.json (${only.join(', ')})`);
  process.exit(0);
}

console.log('brand');
await mkdir(out('public', 'brand'), { recursive: true });
for (const [src, name] of [['logo.png', 'makend-light.png'], ['myLogo.png', 'makend-dark.png']]) {
  const info = await sharp(out('scripts', 'source', src)).trim().png({ compressionLevel: 9 }).toFile(out('public', 'brand', name));
  console.log(`  public/brand/${name}  ${info.width}x${info.height}`);
  data[name.replace('.png', '').replace('-', '_')] = { width: info.width, height: info.height };
}
const portrait = out('scripts', 'source', 'pp.png');
data.portrait = await toWebp(portrait, out('public', 'brand', 'portrait.webp'), { quality: 85 });
data.portrait.blurDataURL = await blur(portrait);

// Favicons: the logo's bracket diamond is a faint grey on transparent, so it is redrawn
// from the same 45° chevron geometry in the site's lilac signal colour.
const diamond = (size, bg) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  ${bg ? `<rect width="64" height="64" fill="${bg}"/>` : ''}
  <g fill="none" stroke="#CBACF9" stroke-width="${bg ? 4 : 6}" stroke-linecap="square" stroke-linejoin="miter">
    <path d="M27 14 L9 32 L27 50"/><path d="M37 14 L55 32 L37 50"/>
  </g></svg>`;
await sharp(Buffer.from(diamond(64))).png().toFile(out('src', 'app', 'icon.png'));
await sharp(Buffer.from(diamond(180, '#0B0B0D'))).resize(180, 180).png().toFile(out('src', 'app', 'apple-icon.png'));
console.log('  src/app/icon.png, src/app/apple-icon.png');

await writeFile(blurPath, JSON.stringify(data, null, 2) + '\n');
console.log('wrote src/content/blur.json');
