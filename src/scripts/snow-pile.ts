// Snow that settles along the bottom edge of the screen and the snowplough that
// clears it. Drawn on the same canvas as the snowfall (see SiteExtras.astro).
const CELL = 8;
/** Facet width of the modern edition, in px. */
const FACET = 32;
/** Seconds of snowfall before the plough sets off. */
const FILL_TIME = 45;
/** Blade height before scaling. The snow never rises above it. */
const BLADE = 29;

const smooth = (t: number) => { const c = Math.min(1, Math.max(0, t)); return c * c * (3 - 2 * c); };

export function createSnowPile() {
  let width = 0;
  let floor = 0;
  let peak = 0;
  let heights: number[] = [];
  // Snow just landed: it raises the surface gradually, never in a jump.
  let fresh: number[] = [];
  let level = 0;
  // The first pass starts from a random side, each next one comes back.
  let direction: 1 | -1 = Math.random() < .5 ? 1 : -1;
  // Distance from the starting edge to the blade; null while the plough is away.
  let blade: number | null = null;
  let travelled = 0;
  let sprayed = 0;
  let spray: { x: number; y: number; vx: number; vy: number; r: number; age: number }[] = [];

  const small = () => width < 640;
  const size = () => small() ? .8 : 1.15;
  // Uneven drifts: some places gather more snow than others.
  const drift = (x: number) => 1 + .2 * Math.sin(x / 97) + .11 * Math.sin(x / 41 + 2) + .05 * Math.sin(x / 19 + 5);
  const onScreen = (distance: number) => direction === 1 ? distance : width - distance;

  function settled(x: number) {
    const at = Math.min(heights.length - 1.001, Math.max(0, x / CELL));
    const i = Math.floor(at);
    return heights[i] + (heights[i + 1] - heights[i]) * (at - i);
  }

  /** Height of the snow at x: the settled layer rises smoothly into the heap at the blade. */
  function heightAt(x: number) {
    const base = settled(x);
    if (blade === null) return base;
    const ahead = (direction === 1 ? x : width - x) - blade;
    // On the way back x is computed as width − blade, so rounding can put the blade itself a hair behind.
    if (ahead < -.01) return 0;
    const gathered = smooth(travelled / (width * .5));
    const top = (BLADE - 5) * size() * (.8 + .2 * gathered);
    const reach = (55 + 60 * gathered) * size();
    return top + (base - top) * smooth(ahead / reach);
  }

  function resize(nextWidth: number, nextFloor: number) {
    width = nextWidth;
    floor = nextFloor;
    peak = small() ? 12 : 18;
    const count = Math.ceil(width / CELL) + 2;
    heights = Array.from({ length: count }, (_, i) => heights[i] ?? level * peak * drift(i * CELL));
    fresh = Array.from({ length: count }, (_, i) => fresh[i] ?? 0);
  }

  function clear() {
    heights.fill(0);
    fresh.fill(0);
    level = 0;
    blade = null;
    spray = [];
  }

  /** A flake touched the pile: leave a small bump that soon evens out. */
  function land(x: number, r: number) {
    const i = Math.round(x / CELL);
    for (const [cell, share] of [[i - 1, .5], [i, 1], [i + 1, .5]]) {
      if (cell >= 0 && cell < fresh.length) fresh[cell] = Math.min(2, fresh[cell] + r * .4 * share);
    }
  }

  function update(dt: number) {
    if (dt <= 0) return;
    if (blade === null) {
      level = Math.min(1, level + dt / FILL_TIME);
      if (level === 1) { blade = -75; travelled = 0; sprayed = 0; }
    }
    const ease = Math.min(1, dt * .9);
    for (let i = 0; i < heights.length; i += 1) {
      const passed = blade !== null && (direction === 1 ? i * CELL : width - i * CELL) < blade - CELL;
      if (passed) { heights[i] = 0; fresh[i] = 0; continue; }
      heights[i] += (level * peak * drift(i * CELL) + fresh[i] - heights[i]) * ease;
      fresh[i] *= 1 - Math.min(1, dt * .25);
    }
    if (blade !== null) {
      const speed = Math.max(80, width / 12);
      blade += speed * dt;
      travelled += speed * dt;
      // A few soft puffs roll off the top of the heap, evenly spaced.
      if (blade > 0 && blade < width && travelled - sprayed > 20) {
        sprayed = travelled;
        spray.push({ x: onScreen(blade + 8), y: floor - (BLADE - 6) * size(), vx: direction * (speed + 18 + Math.random() * 30), vy: -(16 + Math.random() * 22), r: 1.6 + Math.random() * 1.8, age: 0 });
      }
      if (blade > width + 150) { blade = null; level = 0; heights.fill(0); fresh.fill(0); direction = direction === 1 ? -1 : 1; }
    }
    for (const p of spray) { p.age += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 70 * dt; }
    spray = spray.filter(p => p.age < 1);
  }

  function drawPlough(ctx: CanvasRenderingContext2D, front: number, dark: boolean, modern: boolean) {
    const body = modern ? '#5a7890' : '#c8652f';
    const cab = modern ? '#3e5d74' : '#b8452a';
    const line = modern ? '#eaf0f4' : dark ? '#f0dfb8' : '#3b342c';
    const accent = modern ? '#f2a674' : '#e0a33a';
    const box = (x: number, y: number, w: number, h: number, fill: string, radius = 0) => {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, modern ? 0 : radius);
      ctx.fillStyle = fill; ctx.fill(); ctx.stroke();
    };
    ctx.save();
    ctx.translate(front, floor);
    // Mirrored on the way back.
    ctx.scale(size() * direction, size());
    ctx.strokeStyle = line;
    ctx.lineWidth = 1.25;
    ctx.lineJoin = modern ? 'miter' : 'round';
    // Origin: the blade tip on the ground; the truck stands to the left of it.
    ctx.beginPath(); ctx.moveTo(-24, -11); ctx.lineTo(-8, -9); ctx.stroke();
    // Hopper with a load of grit, then the chassis.
    ctx.beginPath(); ctx.moveTo(-104, -38); ctx.lineTo(-56, -38); ctx.lineTo(-61, -17); ctx.lineTo(-99, -17); ctx.closePath();
    ctx.fillStyle = body; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-99, -38);
    if (modern) { ctx.lineTo(-86, -44); ctx.lineTo(-70, -43); ctx.lineTo(-61, -38); } else ctx.quadraticCurveTo(-80, -49, -61, -38);
    ctx.fillStyle = '#e9eff4'; ctx.fill(); ctx.stroke();
    box(-104, -17, 82, 6, body, 1);
    box(-52, -44, 28, 27, cab, 4);
    box(-41, -39, 13, 11, modern ? '#dae4eb' : '#f7e7c4', 2);
    // Beacon: a slow, soft pulse.
    ctx.globalAlpha = .8 + .2 * Math.sin(travelled / 60);
    box(-43, -49, 8, 5, accent, 2);
    ctx.globalAlpha = 1;
    for (const x of [-90, -72, -35]) {
      ctx.beginPath(); ctx.arc(x, -8, 8, 0, Math.PI * 2);
      ctx.fillStyle = modern ? '#193341' : '#2b2722'; ctx.fill(); ctx.stroke();
      ctx.beginPath();
      for (const a of [0, Math.PI / 2]) {
        const turn = travelled / (8 * size()) + a;
        ctx.moveTo(x - Math.cos(turn) * 4, -8 - Math.sin(turn) * 4);
        ctx.lineTo(x + Math.cos(turn) * 4, -8 + Math.sin(turn) * 4);
      }
      ctx.stroke();
    }
    // Curved blade, always taller than the snow it pushes.
    ctx.beginPath(); ctx.moveTo(0, -1);
    if (modern) { ctx.lineTo(-8, -8); ctx.lineTo(-8, -20); ctx.lineTo(0, -BLADE); } else ctx.quadraticCurveTo(-15, -14, 0, -BLADE);
    ctx.lineWidth = 4; ctx.strokeStyle = accent; ctx.stroke();
    ctx.restore();
  }

  function draw(ctx: CanvasRenderingContext2D, dark: boolean, modern: boolean) {
    const fill = dark ? '#e3ebf1' : modern ? '#e4edf4' : '#e6edf2';
    const edge = dark ? '#ffffff' : '#9fb4c8';
    const start = Math.max(0, blade ?? 0);
    if (level > .005 && start < width) {
      // One continuous surface from the blade to the far edge. The magazine gets
      // soft drifts; the modern edition is cut on a grid fixed to the screen, so
      // facets do not jump while the plough moves.
      const grid = modern ? FACET : 4;
      const from = onScreen(start);
      const far = direction === 1 ? width + FACET : -FACET;
      ctx.beginPath();
      ctx.moveTo(from, floor - heightAt(from));
      if (direction === 1) for (let x = (Math.floor(from / grid) + 1) * grid; x < far; x += grid) ctx.lineTo(x, floor - heightAt(x));
      else for (let x = (Math.ceil(from / grid) - 1) * grid; x > far; x -= grid) ctx.lineTo(x, floor - heightAt(Math.max(0, x)));
      ctx.lineTo(far, floor - heightAt(Math.min(width, Math.max(0, far))));
      ctx.lineWidth = 1.5; ctx.strokeStyle = edge; ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.lineTo(far, floor + 2); ctx.lineTo(from, floor + 2);
      if (blade !== null && blade > 0) {
        // Snow fills the hollow of the blade.
        const back = (x: number) => from - x * size() * direction;
        const top = floor - heightAt(from);
        if (modern) { ctx.lineTo(back(8), floor - 8 * size()); ctx.lineTo(back(8), Math.max(top, floor - 20 * size())); }
        else ctx.quadraticCurveTo(back(15), floor - 14 * size(), from, top);
      }
      ctx.closePath();
      ctx.fillStyle = fill; ctx.fill();
    }
    ctx.fillStyle = dark ? '#ffffff' : modern ? '#c4d3de' : '#c9d6e1';
    for (const p of spray) {
      ctx.globalAlpha = Math.sin(Math.PI * p.age) * .85;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (blade !== null) drawPlough(ctx, onScreen(blade), dark, modern);
  }

  return { resize, clear, land, update, draw, surfaceAt: (x: number) => floor - heightAt(x), get plough() { return blade === null ? null : { x: onScreen(blade), direction }; }, bladeHeight: () => BLADE * size() };
}
