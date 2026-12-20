import { type Brush, glow, line, surface, width } from './drawing';

// Painted engine and coach share a sheet. Register their wheels on the same rail.
function carriage(image: HTMLImageElement, engine: boolean) {
  const c = surface(1000, 248);
  if (engine) c.drawImage(image, 30, 27, 1710, 420, 0, 0, 1000, 248);
  else c.drawImage(image, 16, 477, 1742, 386, 0, 21, 1000, 227);
  return c.canvas;
}

function trestle() {
  const c = surface(420, 520);
  const strut = (x: number, y: number, u: number, v: number, w: number) => {
    line(c, x, y, u, v, w + 2, '#8a7173');
    line(c, x, y + 2, u, v + 2, w, '#131e30');
  };
  for (let i = 0; i < 7; i++) {
    const x = i * 60;
    strut(x, 19, x + 30, 66, 5);
    strut(x + 30, 66, x + 60, 19, 5);
  }
  for (const y of [20, 68]) strut(0, y, 420, y, 10);
  for (let i = 0; i < 4; i++) {
    const y = 70 + i * 112, l = 167 - i * 14, r = 420 - l;
    strut(l, y, r + 14, y + 112, 8);
    strut(r, y, l - 14, y + 112, 8);
    strut(l - 14, y + 112, r + 14, y + 112, 10);
  }
  for (const s of [-1, 1]) strut(210 + s * 43, 68, 210 + s * 99, 518, 21);
  c.fillStyle = '#0a1421';
  c.fillRect(0, 5, 420, 12);
  c.fillStyle = '#b1aec2';
  c.fillRect(0, 4, 420, 3);
  for (let x = 0; x < 420; x += 14) c.fillRect(x, 0, 8, 4);
  return c.canvas;
}

export function railway(stock: HTMLImageElement, firs: HTMLImageElement) {
  const loco = carriage(stock, true), coach = carriage(stock, false), span = trestle();

  function train(c: Brush, nose: number, t: number) {
    for (let i = 0; i <= 10; i++) {
      const left = nose - 500 * (i + 1);
      c.drawImage(i ? coach : loco, left, -121 + Math.sin(t * 16 + i * 5), 503, 124);
    }
    const x = nose - 13;
    const beam = c.createLinearGradient(x, 0, x + 330, 0);
    beam.addColorStop(0, '#ffda94a6');
    beam.addColorStop(1, '#ffce7300');
    c.fillStyle = beam;
    c.beginPath();
    c.moveTo(x - 4, -77);
    c.lineTo(x + 330, -105);
    c.lineTo(x + 330, 26);
    c.lineTo(x - 4, -69);
    c.fill();
    glow(c, x - 4, -73, 120, '#ffaf53', .62);
    glow(c, x - 4, -73, 30, '#fff9d5', 1);
  }

  return (c: Brush, t: number, title: boolean) => {
    c.save();
    const scale = title ? .44 : 1.08 - t * .071;
    const track = t * (title ? 22 : 260);
    c.translate(960, title ? 624 : 502 - t * 16);
    c.scale(scale, scale);
    const start = -Math.ceil(960 / (420 * scale));
    for (let i = start; i <= -start + 1; i++) c.drawImage(span, i * 420 - track % 420, 0, 421, 520);
    train(c, (title ? -2500 : -620) + t * (title ? 527 : 393), t);
    c.restore();

    // Near bank moves faster than the peaks. Keep the central gap open for the train.
    const spread = title ? 2350 : 2750;
    const drift = title ? 26 * t : 167 * t;
    const bankHeight = title ? 670 : 850 - 47 * t;
    c.drawImage(firs, width / 2 - spread / 2 + (title ? 119 : 317) - drift,
      865 - bankHeight, spread, bankHeight);
  };
}
