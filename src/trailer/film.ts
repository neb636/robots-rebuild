import longPond from '../../story-draft/long-pond.jpg';
import platform from '../../story-draft/the-platform.jpg';
import { cedar } from './cedar';
import { ease, glow, height, lerp, width } from './drawing';
import { blackout, flicker, passingWindows, puddles, searchlight, weather, windshield } from './effects';
import { railway } from './rail';
import { duration, knocks } from './score';

const paintings = import.meta.glob<string>('../../story-draft/trailer/*.webp', {
  eager: true, query: '?url', import: 'default',
});

async function loadArt() {
  const urls: Record<string, string> = { longPond, platform };
  for (const [path, url] of Object.entries(paintings)) urls[path.split('/').pop()!.split('.')[0]] = url;
  const images: Record<string, HTMLImageElement> = {};
  await Promise.all(Object.entries(urls).map(async ([name, url]) => {
    const image = new Image();
    image.src = url;
    await image.decode();
    images[name] = image;
  }));
  return images;
}

type Camera = [scale: number, anchorX: number, anchorY: number];
type Shot = [start: number, scene: string, from?: Camera, to?: Camera];
const shots: Shot[] = [
  [0, 'pipes', [1.95, .024, .38], [1.03, .5, .5]],
  [6.25, 'boston', [1.12, .01, .58], [1, .6, .3]],
  [11.25, 'black'],
  [13.75, 'wharf', [1.05, .4, .5], [1.28, .72, .13]],
  [17.5, 'beam', [1.4, .52, .8], [1, .5, .4]],
  [20, 'theo', [1.26, .33, .21], [1.02, .3, .37]],
  [23.75, 'wren', [1.05, .34, .5], [1.31, .69, .3]],
  [27.5, 'bridge', [1.14, .04, .52], [1, .5, .51]],
  [31.25, 'station', [1.25, .5, .15], [1, .5, .5]],
  [35, 'longPond', [1.28, .98, .55], [1, .5, .5]],
  [40, 'offer', [1.34, .53, .35], [1, .5, .5]],
  [43.75, 'table', [1.04, .5, .52], [1.19, .5, .5]],
  [48.75, 'boxcar', [1.06, .5, .25], [1.18, .19, .33]],
  [52.5, 'lining', [1.08, .6, .5], [1.84, .5, .5]],
  [56.25, 'storm', [1.15, .02, .76], [1.21, .91, .6]],
  [58.75, 'plow', [1.04, .5, .4], [1.15, .5, .49]],
  [60, 'jerome', [1.05, .4, .6], [1.36, .85, .38]],
  [62.5, 'assembly', [1.51, .78, .48], [1, .32, .38]],
  [65, 'coach'],
  [66.25, 'window', [1, .5, .5], [1.26, .64, .45]],
  [68.75, 'night-train', [1.03, .97, .44], [1.52, .99, .4]],
  [71.25, 'platform', [1.38, .5, .45], [1, .49, .56]],
  [73.75, 'door', [1.41, .76, .57], [1.06, .54, .49]],
  [77.5, 'marcus', [1, .73, .44], [1.15, .81, .2]],
  [80, 'title', [1.06, .84, .7], [1, .3, .5]],
];

// On a portrait phone, show half of the panorama. Follow the actors through the
// shot instead of cutting off one friend or shrinking the whole film to a strip.
const portraitFraming: Record<string, [number, number]> = {
  pipes: [.7, .5], boston: [.3, .75], wharf: [.59, .67], theo: [.28, .35],
  wren: [.433, .49], bridge: [.28, .68], longPond: [.71, .72], boxcar: [.57, .33],
  storm: [.31, .64], jerome: [.61, .73], window: [.554, .58],
  'night-train': [.74, .73], door: [.56, .55], marcus: [.72, .74],
};

// Theo's letter is part of the picture, even with the optional sound captions off.
type Intertitle = [start: number, end: number, text: string, x: number, y: number, style?: 'place' | 'thought'];
const letter: Intertitle[] = [
  [1.13, 3.25, 'You there?', .22, .76, 'thought'],
  [3.53, 5.9, 'Yeah.', .77, .76, 'thought'],
  [6.42, 9.65, 'Boston   ·   2028', .5, .12, 'place'],
  [11.34, 13.66, 'Two years later', .5, .5],
  [13.86, 17.36, 'You got me out\nof Boston, Marcus.', .245, .49],
  [20.12, 23.69, 'Solace put you to work\nin California.', .74, .56],
  [23.88, 27.43, 'Now it’s sending Wren’s mother home.', .5, .82],
  [27.62, 31.1, '312 passengers on a train to Boston.', .5, .22],
  [31.48, 34.82, 'The lights never came back.', .5, .68],
  [35.42, 39.88, 'We had nine weeks\nto find them beds.', .223, .52],
  [40.23, 43.68, 'So we knocked\non doors.', .773, .52],
  [48.92, 52.47, 'I carried their promises west.', .5, .82],
  [52.72, 56.09, 'I saved one for you.', .5, .81, 'thought'],
  [75.45, 77.45, 'You there?', .815, .51, 'thought'],
];

export const announcement = {
  start: 7.23, end: 10.86, voice: 'solace', text: 'Power will resume in twelve minutes.',
};
const sounds: [number, number, string][] = [
  [knocks[0], 2.68, '[two knocks on a pipe]'],
  [knocks[2], 5.06, '[one knock through iron]'],
  [6.25, 7.2, '[three glass notes]'],
  [announcement.start, announcement.end, 'Solace: ' + announcement.text],
  [14.48, 16.9, '[drones approach in the rain]'],
  [26.52, 28.38, '[distant train horn]'],
  [28.6, 31.12, '[wheels clatter]'],
  [44.57, 46.04, '[cedar splits]'],
  [56.5, 58.27, '[thunder rolls]'],
  [68, 70, '[train horn]'],
  [knocks[3], 76.92, '[two knocks on wood]'],
  [knocks[5], 81.26, '[one knock back]'],
];

export async function film(canvas: HTMLCanvasElement, words: HTMLElement, title: HTMLElement) {
  const [images] = await Promise.all([loadArt(), document.fonts.load('italic 500 88px "Cormorant Garamond"')]);
  const c = canvas.getContext('2d', { alpha: false })!;
  const lights = blackout(images.blackout), split = cedar();

  const crossing = railway(images['rolling-stock'], images.firs);
  let portrait = false;

  function resize() {
    portrait = canvas.clientWidth > canvas.parentElement!.clientWidth;
    const w = Math.min(width, Math.round(canvas.clientWidth * devicePixelRatio));
    if (w && canvas.width !== w) {
      canvas.width = w;
      canvas.height = Math.round(w * height / width);
      c.setTransform(w / width, 0, 0, canvas.height / height, 0, 0);
    }
  }

  function grade(opacity: number, color = '#030609') {
    if (opacity <= 0) return;
    c.save();
    c.globalAlpha = opacity;
    c.fillStyle = color;
    c.fillRect(0, 0, width, height);
    c.restore();
  }

  function draw(t: number) {
    let n = 0;
    while (n + 1 < shots.length && shots[n + 1][0] <= t) n++;
    const [start, scene, from, to] = shots[n];
    const end = shots[n + 1]?.[0] ?? duration;
    const local = t - start, p = local / (end - start);
    const u = scene === 'pipes' ? ease(t, 1.62, 5.34) : (p + ease(p, 0, 1)) * .5;
    const art = images[scene] ?? images.pass;
    const framing = portraitFraming[scene];
    const center = portrait && framing ? lerp(framing[0], framing[1], u) : .5;
    canvas.style.transform = portrait ? 'translateX(' + (25 - 100 * center) + '%)' : '';

    c.save();
    if (from && to) {
      const zoom = lerp(from[0], to[0], u);
      const left = width * (1 - zoom) * lerp(from[1], to[1], u);
      const top = height * (1 - zoom) * lerp(from[2], to[2], p);
      c.translate(left, top);
      c.scale(zoom, zoom);
    }
    if (scene === 'plow') c.translate(Math.sin(t * 23) * 4, Math.cos(t * 32) * 5);
    if (scene !== 'black' && scene !== 'coach') c.drawImage(art, 0, 0, width, height);
    switch (scene) {
      case 'pipes': {
        // Reveal the room on the other side after the two knocks.
        const shade = c.createLinearGradient(961, 0, 1010, 0);
        shade.addColorStop(0, '#03060900');
        shade.addColorStop(1, '#030609');
        c.save();
        c.fillStyle = shade;
        c.globalAlpha = 1 - ease(t, 2.4, 3.96);
        c.fillRect(961, 0, 960, height);
        c.restore();
        glow(c, 400, 213, 394, '#ff9f4b', .24 + .04 * Math.sin(7 * t));
        break;
      }
      case 'boston': lights(c, t); break;
      case 'wharf':
        searchlight(c, 326, 150, 469 + 962 * p, .33);
        searchlight(c, 460, 199, 1230 - 510 * p, .25);
        glow(c, 176, 158, 200, '#ff9927', .25);
        break;
      case 'beam':
        searchlight(c, 566, 115, 1240, .45 + .17 * Math.sin(t * 4));
        searchlight(c, 1367, 91, 736, .62 - .13 * Math.sin(t * 5));
        puddles(c, t);
        break;
      case 'theo': glow(c, 69, 107, 644, '#ff8647', .26 + Math.sin(4 * t) * .1); break;
      case 'wren': glow(c, 702, 442, 469, '#ffaf43', .19 + Math.sin(7 * t) * .07); break;
      case 'longPond': glow(c, 1705, 519, 216, '#ff8b29', .34 + .1 * Math.sin(t * 14)); break;
      case 'boxcar': flicker(c, local); break;
      case 'table':
        if (portrait) { c.translate(960 * .36, 400 * .36); c.scale(.64, .64); }
        split(c, t);
        break;
      case 'storm': glow(c, 1208, 321, 580, '#c6eaff', .64 * Math.exp(-local * 4)); break;
      case 'plow': windshield(c, local); break;
      case 'coach': passingWindows(c, art, local); break;
      case 'jerome': glow(c, 960, 110, 499, '#ffbe68', .16 + .1 * Math.cos(t * 15)); break;
      case 'night-train': glow(c, 1634, 284, 135 + u * 600, '#ffd67e', .42 + u * .48); break;
      case 'door': glow(c, 1303, 222, 345, '#ffbf65', .24 * p); break;
    }
    c.restore();

    switch (scene) {
      case 'black': grade(1); break;
      case 'bridge': case 'title':
        if (scene === 'title') grade(.45, '#07122b');
        crossing(c, local, scene === 'title');
        weather(c, t, 'snow', .42);
        break;
      case 'theo': case 'beam': case 'wharf': weather(c, t, 'rain'); break;
      case 'storm':
        weather(c, t, 'rain', 2.2);
        grade(.28 * Math.exp(-12 * Math.abs(local - .13)), '#d9efff');
        break;
      case 'window': case 'platform': case 'night-train': case 'station':
        weather(c, t, 'snow', scene === 'night-train' ? 4.3 : .74);
        break;
      case 'longPond': case 'offer': weather(c, t, 'leaves', .56); break;
      case 'boston': case 'plow': case 'coach': break;
      default: weather(c, t, 'dust');
    }

    const line = letter.find(([a, b]) => t >= a && t < b);
    words.hidden = !line;
    if (line) {
      const [a, b, text, x, y, style = ''] = line;
      const opacity = ease(t, a, a + .34) * (1 - ease(t, b - .29, b));
      if (words.textContent !== text) {
        words.textContent = text;
        words.className = style;
      }
      const anchorY = portrait && scene !== 'black' && style !== 'place' ? .827 : y;
      words.style.left = (portrait ? 50 : 100 * x) + '%';
      words.style.top = (100 * anchorY) + '%';
      words.style.opacity = String(opacity);
      const cx = width * (portrait ? center : x), cy = height * anchorY;
      c.save();
      c.translate(cx, cy);
      c.scale(text.includes('\n') ? 1.25 : 2.1, 1);
      const shade = c.createRadialGradient(0, 0, 46, 0, 0, 467);
      shade.addColorStop(0, '#0309119e');
      shade.addColorStop(1, '#03091100');
      c.globalAlpha = opacity;
      c.fillStyle = shade;
      c.fillRect(-467, -467, 934, 934);
      c.restore();
    }
    title.hidden = scene !== 'title';
    if (!title.hidden) title.style.opacity = String(ease(local, .15, 1.75) * (1 - ease(t, 88, 89.72)));

    // Straight cuts on the accents. Fade only at the breaks where sound continues alone.
    if (n === 0) grade(1 - ease(t, 0, .87));
    if (scene === 'boston') grade(ease(t, 10.6, 11.25));
    if (scene === 'wharf') grade(1 - ease(local, 0, .71));
    if (scene === 'beam') grade(.68 * Math.exp(-local * 8), '#d3efff');
    if (scene === 'marcus') grade(ease(t, 78.94, 79.59));
    if (scene === 'title') grade(1 - ease(t, 80, 80.86) + ease(t, 88, duration));
    return sounds.find(([a, b]) => t >= a && t < b)?.[2] ?? '';
  }

  return { draw, resize };
}
