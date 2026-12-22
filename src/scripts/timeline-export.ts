export interface TimelineEntry {
  name: string;
  period: string;
  year: string;
  highlight: string;
  image?: string;
}

type TimelineDesign = 'magazine' | 'modern';

const PALETTES = {
  magazine: { canvas:'#f5f0e6', card:'#e9e0d1', ink:'#251e19', muted:'#74695a', accent:'#873c22', line:'#d5c8b4', photo:'#fffaf1', sans:'system-ui', mono:'system-ui' },
  modern: { canvas:'#f7f8f9', card:'#ffffff', ink:'#12191f', muted:'#5f6b76', accent:'#9a4521', line:'#b9c2ca', photo:'#ffffff', sans:"'Inter Variable', system-ui", mono:"'IBM Plex Mono', monospace" },
} as const;

function fitText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let truncated = text;
  while (truncated.length > 1 && ctx.measureText(`${truncated}…`).width > maxWidth) truncated = truncated.slice(0, -1);
  return `${truncated}…`;
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width <= maxWidth || !line) line = next;
    else { lines.push(line); line = word; }
    if (lines.length === maxLines) break;
  }
  if (line && lines.length < maxLines) lines.push(line);
  const consumed = lines.join(' ').split(/\s+/).filter(Boolean).length;
  if (consumed < words.length && lines.length) lines[lines.length - 1] = fitText(ctx, `${lines.at(-1)}…`, maxWidth);
  return lines;
}

async function loadImage(url?: string): Promise<HTMLImageElement | null> {
  if (!url) return null;
  const image = new Image();
  image.crossOrigin = 'anonymous';
  image.src = url;
  try { await image.decode(); return image.naturalWidth ? image : null; }
  catch { return null; }
}

export async function renderTimeline(entries: TimelineEntry[], title: string, site: string, design: TimelineDesign, releaseLabel: string): Promise<Blob> {
  const palette = PALETTES[design];
  const columns = 3;
  const margin = 34;
  const gap = 14;
  const cardWidth = (1200 - margin * 2 - gap * (columns - 1)) / columns;
  const cardHeight = 160;
  const modern = design === 'modern';
  const top = modern ? 156 : 132;
  const rowGap = 14;
  const rows = Math.ceil(entries.length / columns);
  const canvas = document.createElement('canvas');
  const pageWidth = 1200;
  const pageHeight = top + rows * (cardHeight + rowGap) + 42;
  // Triple resolution for print and zoom; long collections step down so the
  // image stays within the canvas limit of phone browsers (16.7 million pixels).
  const scale = Math.min(3, Math.sqrt(16_000_000 / (pageWidth * pageHeight)));
  canvas.width = Math.round(pageWidth * scale);
  canvas.height = Math.round(pageHeight * scale);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  ctx.scale(scale, scale);
  ctx.imageSmoothingQuality = 'high';

  if (modern) {
    const weights = ["600 16px 'Inter Variable'", "500 16px 'IBM Plex Mono'"];
    await Promise.all(weights.map(font => document.fonts.load(font, 'Аа Aa 0').catch(() => [])));
  }

  ctx.fillStyle = palette.canvas;
  ctx.fillRect(0, 0, pageWidth, pageHeight);
  if (modern) {
    // Technical passport: a blue drafting band closed by a double copper line.
    ctx.fillStyle = '#193341';
    ctx.fillRect(0, 0, pageWidth, 126);
    ctx.fillStyle = '#ffffff14';
    for (let x = 0; x < pageWidth; x += 32) ctx.fillRect(x, 0, 1, 126);
    for (let y = 0; y < 126; y += 32) ctx.fillRect(0, y, pageWidth, 1);
    ctx.fillStyle = '#f2a674';
    ctx.fillRect(0, 126, pageWidth, 1);
    ctx.fillRect(0, 129, pageWidth, 1);
  }
  ctx.fillStyle = modern ? '#f2a674' : palette.accent;
  ctx.fillRect(margin, 28, 42, 4);
  ctx.font = `600 16px ${palette.sans}`;
  ctx.fillText(fitText(ctx, site, 1120), margin, 56);
  ctx.fillStyle = modern ? '#ffffff' : palette.ink;
  ctx.font = `bold 36px ${palette.sans}`;
  ctx.fillText(fitText(ctx, title, 1120), margin, 104);

  for (let offset = 0; offset < entries.length; offset += 9) {
    await Promise.all(entries.slice(offset, offset + 9).map(async (entry, localIndex) => {
      const index = offset + localIndex;
      const column = index % columns;
      const row = Math.floor(index / columns);
      const x = margin + column * (cardWidth + gap);
      const y = top + row * (cardHeight + rowGap);
      const image = await loadImage(entry.image);

      ctx.fillStyle = palette.card;
      ctx.fillRect(x, y, cardWidth, cardHeight);
      if (modern) {
        // Sheet frame with corner ticks.
        ctx.strokeStyle = palette.ink;
        ctx.lineWidth = 1;
        ctx.strokeRect(x + .5, y + .5, cardWidth - 1, cardHeight - 1);
        ctx.fillStyle = palette.accent;
        for (const [cx, cy, dx, dy] of [[x, y, 1, 1], [x + cardWidth, y, -1, 1], [x, y + cardHeight, 1, -1], [x + cardWidth, y + cardHeight, -1, -1]]) {
          ctx.fillRect(cx, cy, 12 * dx, 2 * dy);
          ctx.fillRect(cx, cy, 2 * dx, 12 * dy);
        }
      } else {
        ctx.fillStyle = palette.accent;
        ctx.fillRect(x, y, 4, cardHeight);
      }
      const imageBox = { x:x + 14, y:y + 14, width:78, height:132 };
      if (image) {
        ctx.fillStyle = palette.photo;
        ctx.fillRect(imageBox.x, imageBox.y, imageBox.width, imageBox.height);
        const scale = Math.min((imageBox.width - 8) / image.naturalWidth, (imageBox.height - 8) / image.naturalHeight);
        const width = image.naturalWidth * scale;
        const height = image.naturalHeight * scale;
        ctx.drawImage(image, imageBox.x + (imageBox.width - width) / 2, imageBox.y + (imageBox.height - height) / 2, width, height);
      }

      const textX = x + (image ? 108 : 18);
      const maxWidth = x + cardWidth - 18 - textX;
      ctx.fillStyle = palette.accent;
      ctx.font = `600 14px ${palette.mono}`;
      ctx.fillText(fitText(ctx, entry.period, maxWidth), textX, y + 34);
      ctx.fillStyle = palette.ink;
      ctx.font = `bold 19px ${palette.sans}`;
      ctx.fillText(fitText(ctx, entry.name, maxWidth), textX, y + 64);
      ctx.fillStyle = palette.muted;
      ctx.font = `600 12px ${palette.sans}`;
      ctx.fillText(fitText(ctx, `${releaseLabel}: ${entry.year}`, maxWidth), textX, y + 88);
      ctx.font = `12px ${palette.sans}`;
      const featureLines = wrapText(ctx, entry.highlight, maxWidth, 3);
      featureLines.forEach((line, lineIndex) => ctx.fillText(line, textX, y + 110 + lineIndex * 16));
    }));
  }

  ctx.fillStyle = palette.muted;
  ctx.font = `11px ${palette.sans}`;
  ctx.fillText(location.host, margin, pageHeight - 14);
  const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('PNG unavailable');
  return blob;
}

export async function downloadTimeline(blob: Blob): Promise<void> {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'mobile-history-timeline.png';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
