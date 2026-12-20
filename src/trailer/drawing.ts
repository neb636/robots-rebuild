// The camera uses 1920 × 800 coordinates, independent of the device pixel ratio.
export type Brush = CanvasRenderingContext2D;
export const width = 1920, height = 800;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const wrap = (n: number, size: number) => n - Math.floor(n / size) * size;

export function ease(t: number, start: number, end: number) {
  const u = Math.min(1, Math.max(0, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

// Keep textures and particle paths identical when a shot is replayed or scrubbed.
export function random(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

export function surface(w: number, h: number) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas.getContext('2d')!;
}

export function line(c: Brush, x: number, y: number, u: number, v: number, size: number, color: string) {
  c.strokeStyle = color;
  c.lineWidth = size;
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(u, v);
  c.stroke();
}

export function glow(c: Brush, x: number, y: number, r: number, color: string, opacity: number) {
  if (opacity <= 0) return;
  c.save();
  c.globalAlpha *= opacity;
  c.globalCompositeOperation = 'screen';
  const halo = c.createRadialGradient(x, y, 0, x, y, r);
  halo.addColorStop(0, color);
  halo.addColorStop(1, color + '00');
  c.fillStyle = halo;
  c.fillRect(x - r, y - r, r * 2, r * 2);
  c.restore();
}
