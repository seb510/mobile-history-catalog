import type { APIRoute } from 'astro';
import { readdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { THUMB_WIDTHS } from '../../../lib/photo-sizes';

const root = path.resolve('public/images/phones');

// Reduced copies for cards and small frames. Originals are never changed:
// the copies are only scaled down, without cropping or retouching.
export async function getStaticPaths() {
  const files = (await readdir(root, { recursive: true })).filter(file => /\.(webp|jpe?g|png)$/i.test(file));
  return THUMB_WIDTHS.flatMap(width => files.map(file => ({
    params: { width: String(width), file: file.replaceAll('\\', '/').replace(/\.[^.]+$/, '') },
    props: { source: file },
  })));
}

export const GET: APIRoute = async ({ params, props }) => {
  const webp = await sharp(path.join(root, (props as { source: string }).source)).rotate()
    .resize({ width: Number(params.width), withoutEnlargement: true })
    .webp({ quality: 80 }).toBuffer();
  return new Response(new Uint8Array(webp), { headers: { 'Content-Type': 'image/webp' } });
};
