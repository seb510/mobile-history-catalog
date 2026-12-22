/** Widths of the reduced copies built by src/pages/thumbs/[width]/[...file].webp.ts. */
export const THUMB_WIDTHS = [160, 480, 960] as const;

/** Rendered width of a phone photo inside a card: narrow on phones, wider on desktop. */
export const CARD_SIZES = '(min-width: 640px) 250px, 150px';

/**
 * `srcset` with reduced copies of a phone photo. The original stays in `src`
 * and in the full-size viewer; formats without a reduced copy return undefined.
 */
export function photoSrcset(image?: string): string | undefined {
  if (!image) return undefined;
  const local = image.match(/^\/images\/phones\/(.+)\.(?:webp|jpe?g|png)$/i);
  if (local) return THUMB_WIDTHS.map(width => `/thumbs/${width}/${local[1]}.webp ${width}w`).join(', ');
  // Commons serves only standard thumbnail widths; 500 px is one of them.
  const commons = image.match(/^https:\/\/upload\.wikimedia\.org\/.+\/thumb\/.+\/(\d+)px-[^/]+$/);
  if (commons && Number(commons[1]) >= 960) {
    return `${image.replace(/\/\d+px-([^/]+)$/, '/500px-$1')} 500w, ${image} ${commons[1]}w`;
  }
  return undefined;
}
