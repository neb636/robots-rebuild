import { type Brush, ease, glow, height, line, random, surface, width, wrap } from './drawing';

const rand = random(62);
const flecks = Array.from({ length: 500 }, () => ({
  x: rand() * width, y: rand() * height, z: rand() ** 2, phase: rand() * 6.28,
}));

export function weather(c: Brush, t: number, kind: 'dust' | 'snow' | 'rain' | 'leaves', wind = 1) {
  const rain = kind === 'rain', dust = kind === 'dust', leaves = kind === 'leaves';
  const count = leaves ? 19 : dust ? 118 : flecks.length;
  c.save();
  c.fillStyle = dust ? '#ffde9c' : '#edf8ff';
  for (let i = 0; i < count; i++) {
    const { x, y, z, phase } = flecks[i];
    const speed = (.3 + z) * t;
    const u = wrap(x - wind * speed * (rain ? 513 : dust ? 18 : 104) + 19 * Math.sin(phase + t), width + 80) - 40;
    const v = wrap(y + speed * (rain ? 1130 : dust ? -14 : 195) + Math.sin(phase + t * 2) * 8, height + 80) - 40;
    c.globalAlpha = (.38 + .25 * Math.cos(t + phase)) * (1 - z * .48);
    if (rain) {
      c.globalAlpha *= .5;
      line(c, u, v, u - (6 + z * 16) * wind, v + 14 + z * 31, .5 + z, '#c9e5ff');
    } else if (leaves) {
      c.save();
      c.translate(u, v);
      c.rotate(t * 2.8 + phase);
      c.scale(.43 + z, Math.cos(t * 5 + phase));
      c.fillStyle = i % 3 ? '#f07824' : '#bb4722';
      c.beginPath();
      c.moveTo(-20, 0);
      c.quadraticCurveTo(-3, -16, 16, 0);
      c.quadraticCurveTo(-5, 19, -20, 0);
      c.fill();
      c.restore();
    } else {
      c.beginPath();
      c.arc(u, v, (1.2 + z * z * 5) * (dust ? .51 : 1), 0, 2 * Math.PI);
      c.fill();
    }
  }
  c.restore();
}

// A travelling matte passes across the two exposures of the same skyline.
export function blackout(city: HTMLImageElement) {
  const layer = surface(width, height);
  return (c: Brush, t: number) => {
    const end = ease(t, 9.35, 10.49);
    if (!end) return;
    const right = (width + 340) * end;
    const mask = layer.createLinearGradient(right - 340, 0, right, 0);
    mask.addColorStop(0, '#000');
    mask.addColorStop(1, '#0000');
    layer.globalCompositeOperation = 'copy';
    layer.drawImage(city, 0, 0, width, height);
    layer.globalCompositeOperation = 'destination-in';
    layer.fillStyle = mask;
    layer.fillRect(0, 0, width, height);
    c.drawImage(layer.canvas, 0, 0);
    glow(c, 1701, 319, 193, '#b1e4ff', end * .32);
  };
}

export function searchlight(c: Brush, x: number, y: number, base: number, power: number) {
  c.save();
  c.globalCompositeOperation = 'screen';
  const light = c.createLinearGradient(0, y, 0, height);
  light.addColorStop(0, '#b8e7ffdf');
  light.addColorStop(1, '#b8e7ff00');
  c.globalAlpha = power;
  c.fillStyle = light;
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(base - 240, height);
  c.lineTo(base + 240, height);
  c.fill();
  glow(c, x, y, 190, '#cbeeff', .6);
  c.restore();
}

export function puddles(c: Brush, t: number) {
  c.save();
  c.strokeStyle = '#caf1ff';
  c.lineWidth = 1.5;
  for (let i = 0; i < 34; i++) {
    const { x, z, phase } = flecks[i];
    const p = wrap(phase + t, 1);
    c.globalAlpha = .7 * (1 - p);
    c.beginPath();
    c.ellipse(x, 642 + z * 165, p * (28 + 71 * z), p * (4 + 7 * z), 0, 0, 2 * Math.PI);
    c.stroke();
  }
  c.restore();
}

// Sunlight cutting through the slats of the moving boxcar.
export function flicker(c: Brush, t: number) {
  c.save();
  c.transform(1, 0, -.45, 1, 0, 0);
  for (let i = 0; i < 3; i++) {
    const x = wrap(i * 920 + 2130 * t, 2760) - 300;
    const shadow = c.createLinearGradient(x, 0, x + 305, 0);
    shadow.addColorStop(0, '#11091a00');
    shadow.addColorStop(.48, '#03091366');
    shadow.addColorStop(1, '#11091a00');
    c.fillStyle = shadow;
    c.fillRect(x, 0, 305, 800);
  }
  c.restore();
}

// The pass from inside the plow. Project the snow outwards from the vanishing
// point and keep it behind the wiper arms and the dashboard.
export function windshield(c: Brush, t: number) {
  c.save();
  c.clip(new Path2D('M80 0H1850L1900 606H1350L1240 495H729L530 537L194 552L24 596Z'));
  c.save();
  c.translate(964, 343);
  for (const { x, y, z, phase } of flecks) {
    const d = wrap(phase - t * (.65 + z), 1) + .1;
    const u = (x - 960) * .48 / d, v = (y - 400) * .48 / d;
    const flight = 1 + .092 / d;
    c.globalAlpha = .45 * (1 - ease(d, .42, 1.1));
    line(c, u, v, u * flight, v * flight, 1.5 / d, '#fff5e6');
  }
  c.restore();
  for (const base of [535, 1450]) {
    c.save();
    c.translate(base, 656);
    c.rotate(-1.36 + 1.55 * Math.sin(t * 3.05) ** 2);
    line(c, 0, 0, 26, -346, 18, '#0a101a');
    line(c, 6, -24, 32, -346, 3, '#777383');
    line(c, 30, -139, 30, -619, 28, '#0d1320');
    line(c, 30, -139, 30, -619, 8, '#1f2837');
    c.restore();
  }
  c.restore();
}

export function passingWindows(c: Brush, image: HTMLImageElement, t: number) {
  // Change speed as we draw level with the train. Brief occlusion between cars.
  const x = wrap(t * 2300 - 240 * t * t - 422, width);
  const bounce = Math.sin(t * 23) * 3;
  for (const dx of [x - width, x]) {
    c.drawImage(image, dx, -5 + bounce, width + 1, height + 10);
  }
  for (let i = 0; i < 2; i++) {
    const post = wrap(t * 4700 + i * 1760, 3520) - 340;
    const shadow = c.createLinearGradient(post, 0, post + 226, 0);
    shadow.addColorStop(0, '#050e1900');
    shadow.addColorStop(.3, '#050e19f3');
    shadow.addColorStop(.7, '#050e19f3');
    shadow.addColorStop(1, '#050e1900');
    c.fillStyle = shadow;
    c.fillRect(post, 0, 226, height);
  }
  weather(c, t, 'snow', -2.5);
}
