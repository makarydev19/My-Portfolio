#!/usr/bin/env node
/**
 * One-off media pipeline (DESIGN.md §4). Run with `npm run media`.
 *
 * - Converts the four concept sites' PNG screenshots into WebP under public/projects/<slug>/
 * - Trims the MAKEND logos into public/brand/
 * - Converts the portrait into public/brand/portrait.webp
 * - Renders the favicon set (app/icon.png, app/apple-icon.png) from the bracket geometry
 * - Writes tiny blur placeholders + true image sizes to src/content/blur.json
 *
 * Source screenshots live outside the repo (SCREENSHOTS_DIR, default /home/user/portfolio).
 * Outputs are committed; the PNG sources are not.
 */
import { mkdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = process.env.SCREENSHOTS_DIR ?? '/home/user/portfolio';
const out = (...p) => path.join(root, ...p);

const projects = [
  { slug: 'lumen-atelier', dir: '01-lumen-atelier', full: true },
  { slug: 'kodo-coffee', dir: '02-kodo-coffee', full: true },
  { slug: 'nocturne-festival', dir: '03-nocturne-festival', gallery: ['lineup', 'tickets'] },
  { slug: 'vanta-ev', dir: '04-vanta-ev', full: true },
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

const data = { projects: {}, portrait: null };

for (const p of projects) {
  const shots = path.join(SRC, p.dir, 'screenshots');
  if (!(await exists(shots))) {
    console.warn(`! missing ${shots}, skipping ${p.slug}`);
    continue;
  }
  console.log(p.slug);
  const dest = out('public', 'projects', p.slug);
  await mkdir(dest, { recursive: true });
  const entry = {};
  entry.desktop = await toWebp(path.join(shots, 'desktop.png'), path.join(dest, 'desktop.webp'), { width: 2400, height: 1500, quality: 80 });
  entry.desktop.blurDataURL = await blur(path.join(shots, 'desktop.png'));
  entry.mobile = await toWebp(path.join(shots, 'mobile.png'), path.join(dest, 'mobile.webp'), { quality: 80 });
  entry.mobile.blurDataURL = await blur(path.join(shots, 'mobile.png'));
  if (p.full) {
    entry.full = await toWebp(path.join(shots, 'full-desktop.png'), path.join(dest, 'full.webp'), { width: 1440, quality: 72 });
  }
  if (p.gallery) {
    entry.gallery = {};
    for (const g of p.gallery) {
      entry.gallery[g] = await toWebp(path.join(shots, `${g}.png`), path.join(dest, `${g}.webp`), { width: 2400, height: 1500, quality: 80 });
      entry.gallery[g].blurDataURL = await blur(path.join(shots, `${g}.png`));
    }
  }
  data.projects[p.slug] = entry;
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

await writeFile(out('src', 'content', 'blur.json'), JSON.stringify(data, null, 2) + '\n');
console.log('wrote src/content/blur.json');
