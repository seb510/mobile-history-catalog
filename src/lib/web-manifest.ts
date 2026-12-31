import { localePath, type Locale } from './locales';
import { t } from './ui-strings';
import { CABINET_NAV } from './ownership-copy';

/** Describes the installed app. Each language is an app of its own: a shared id would rename it on every language switch. */
export function webManifest(locale: Locale) {
  const strings = t(locale);
  const start = localePath(locale, '/');
  return new Response(JSON.stringify({
    id: start,
    name: strings.siteName,
    short_name: strings.siteName,
    description: strings.footer.about,
    lang: locale,
    start_url: start,
    scope: '/',
    display: 'standalone',
    background_color: '#193341',
    theme_color: '#193341',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: strings.nav.catalog, url: localePath(locale, '/catalog/') },
      { name: CABINET_NAV[locale], url: localePath(locale, '/favorites/') },
    ],
  }), { headers: { 'Content-Type': 'application/manifest+json' } });
}
