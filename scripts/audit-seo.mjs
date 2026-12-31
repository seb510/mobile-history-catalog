import fs from 'node:fs';
import path from 'node:path';
import { loadEnv } from 'vite';

const root = path.resolve('dist');
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]);
const pages = new Map();
const issues = [];
for (const file of walk(root).filter((file) => file.endsWith('.html'))) {
  const html = fs.readFileSync(file, 'utf8');
  const pathname = '/' + path.relative(root, file).replaceAll('\\', '/').replace(/index\.html$/, '');
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  const robots = html.match(/<meta name="robots" content="([^"]+)"/)?.[1];
  if (pathname === '/evolution/' || pathname === '/en/evolution/') {
    const target = pathname.replace('evolution/', '#evolution');
    if (!robots?.includes('noindex') || !canonical?.endsWith(target) ||
        !html.includes('http-equiv="refresh" content="0;url=' + target + '"')) {
      issues.push(pathname + ': invalid redirect to the homepage evolution scene');
    }
    continue;
  }
  if (/\/(catalog|brands\/[^/]+)\/evolution\/$/.test(pathname)) {
    // Frames for the Evolution window of the catalog or a brand: a fragment kept out of search by _headers.
    if (/<html/i.test(html) || !html.includes('data-evolution-frame')) issues.push(pathname + ': expected a fragment with Evolution frames');
    continue;
  }
  if (!canonical || !title || !description || !robots) issues.push(`${pathname}: missing core metadata`);
  if ((html.match(/<h1(?:\s|>)/g) || []).length !== 1) issues.push(`${pathname}: expected exactly one H1`);
  for (const match of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(match[1]); } catch { issues.push(`${pathname}: invalid JSON-LD`); }
  }
  const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((match) => ({ locale: match[1], url: match[2] }));
  const ogImage = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  if (!ogImage || !/^https?:\/\//.test(ogImage)) issues.push(pathname + ': missing absolute OG image URL');
  if (ogImage) {
    const imageUrl = new URL(ogImage);
    if (imageUrl.pathname.startsWith('/og/phones/')) {
      const localImage = path.join(root, imageUrl.pathname.slice(1));
      if (!fs.existsSync(localImage)) issues.push(pathname + ': generated OG image is missing');
      for (const [property, value] of [['type','image/jpeg'],['width','1200'],['height','630']]) {
        if (!html.includes('<meta property="og:image:' + property + '" content="' + value + '"')) issues.push(pathname + ': incorrect OG image ' + property);
      }
    }
  }
  pages.set(pathname, { canonical, title, robots, alternates });
}
const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (!urls.length || new Set(urls).size !== urls.length) issues.push('Sitemap empty or duplicated');
const titles = new Set();
for (const url of urls) {
  const pathname = new URL(url).pathname;
  const page = pages.get(pathname);
  if (!page || page.canonical !== url) issues.push(`${pathname}: sitemap must contain existing self-canonical pages only`);
  if (pathname.includes('404')) issues.push(`${pathname}: error page in sitemap`);
  if (titles.has(page?.title)) issues.push(`${pathname}: duplicate indexable title`);
  titles.add(page?.title);
}
// /favorites/ (personal localStorage data) and /search/ (query-param results) are always noindex,
// regardless of SEO_INDEXABLE — same as 404 — because they are excluded from indexablePaths().
const alwaysNoindex = (pathname) => pathname.includes('404') || /\/(favorites|search)\/$/.test(pathname);
for (const [pathname, page] of pages) {
  if (pathname.includes('404') && !page.robots?.includes('noindex')) issues.push(`${pathname}: error page must be noindex`);
  for (const alt of page.alternates) {
    const target = pages.get(new URL(alt.url).pathname);
    if (!target || target.canonical !== alt.url) issues.push(`${pathname}: alternate targets a missing or noncanonical translation`);
    if (!target?.alternates.some((reverse) => reverse.url === page.canonical)) issues.push(`${pathname}: alternate lacks reciprocal link`);
  }
}
const enabled = loadEnv('production', process.cwd(), '').SEO_INDEXABLE === 'true';
const robotsTxt = fs.readFileSync(path.join(root, 'robots.txt'), 'utf8');
if (enabled ? !robotsTxt.includes('Sitemap:') || robotsTxt.includes('Disallow: /') : !robotsTxt.includes('Disallow: /')) issues.push('robots.txt does not match indexing mode');
for (const [pathname, page] of pages) {
  if (enabled && !alwaysNoindex(pathname) ? page.robots?.includes('noindex') : !page.robots?.includes('noindex')) issues.push(`${pathname}: incorrect robots mode`);
}
if (issues.length) { console.error(issues.join('\n')); process.exitCode = 1; }
else console.log(`SEO audit passed: ${pages.size} HTML pages, ${urls.length} canonical sitemap URLs, indexing ${enabled ? 'enabled' : 'disabled'}.`);
