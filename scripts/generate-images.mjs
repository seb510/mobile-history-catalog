// Rasterizes the hand-authored SVG logo (public/favicon.svg) into the PNG sizes browsers/social
// crawlers actually need. Run manually with `npm run gen:images` whenever the logo changes —
// these are static, hand-curated brand assets like everything else in this project, not a build
// step that needs to run on every `astro build`.
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(import.meta.url)) + '/..';
const faviconSvg = readFileSync(path.join(root, 'public/favicon.svg'));

// iOS rounds the corners itself, so the home-screen icon gets a square, opaque tile.
const squareSvg = faviconSvg.toString().replace('rx="6" class="tile"', 'class="tile"');
// On a background of the tile's own colour only the handset is needed.
const handset = faviconSvg.toString().replace(/<rect width="64"[^>]*\/>/, '');

async function renderFavicons() {
  await sharp(faviconSvg).resize(32, 32).png().toFile(path.join(root, 'public/favicon-32.png'));
  await sharp(Buffer.from(squareSvg)).resize(180, 180).flatten({ background: '#193341' }).png().toFile(path.join(root, 'public/apple-touch-icon.png'));
  // Installed app (web-manifest.ts). Android cuts the maskable icon to its own shape, so the handset is smaller there.
  for (const size of [192, 512]) await sharp(faviconSvg, { density: 600 }).resize(size, size).png().toFile(path.join(root, `public/icon-${size}.png`));
  const maskable = `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" fill="#193341"/>${handset.replace('<svg ', '<svg x="4.8" y="4.8" width="54.4" height="54.4" ')}</svg>`;
  await sharp(Buffer.from(maskable), { density: 600 }).resize(512, 512).png().toFile(path.join(root, 'public/icon-maskable-512.png'));
  console.log('favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png, icon-maskable-512.png written');
}

function ogSvg({ siteName, tagline }) {
  // Drafting sheet in the --bp-* blues of the technical passport.
  const tick = (x, y, dx, dy) => `<path d="M${x + 22 * dx} ${y}H${x}V${y + 22 * dy}" fill="none" stroke="#f2a674" stroke-width="3" />`;
  return `
  <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
        <path d="M32 0H0V32" fill="none" stroke="#ffffff" stroke-opacity=".08" />
      </pattern>
    </defs>
    <rect width="1200" height="630" fill="#193341" />
    <rect width="1200" height="630" fill="url(#grid)" />
    <rect x="40" y="40" width="1120" height="550" fill="none" stroke="#5a7890" />
    ${tick(40, 40, 1, 1)}${tick(1160, 40, -1, 1)}${tick(40, 590, 1, -1)}${tick(1160, 590, -1, -1)}
    ${handset.replace('<svg ', '<svg x="60" y="125" width="380" height="380" ')}
    <text x="420" y="300" font-family="Arial, sans-serif" font-size="78" font-weight="700" fill="#ffffff">${siteName}</text>
    <text x="422" y="358" font-family="Arial, sans-serif" font-size="36" fill="#c4d3de">${tagline}</text>
    <path d="M422 398H1100" stroke="#5a7890" />
    <text x="422" y="442" font-family="Consolas, monospace" font-size="30" fill="#f2a674">1997 — ${new Date().getFullYear()}</text>
  </svg>`;
}

async function renderOg() {
  const svg = ogSvg({ siteName: 'Мобільна Історія', tagline: 'Телефони з характером' });
  await sharp(Buffer.from(svg)).png().toFile(path.join(root, 'public/og-image.png'));
  console.log('og-image.png written');
}

await renderFavicons();
await renderOg();
