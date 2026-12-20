import { FilmAudio } from '../audio';

// 36 bars at 96 bpm. The first four rising notes are the game's title theme.
// The two short notes, space and reply migrate from the pipe to the wheels.
const beat = 60 / 96;
const bar = beat * 4;
export const duration = 36 * bar;
// The city falls silent between the power cut and the wharf. The first reel can
// play immediately while the longer orchestral mix renders behind it.
export const cut = 12;
export const knocks = [1.02, 1.37, 3.49, 75.22, 75.57, 79.66] as const;

export function score(opening = false) {
  const mix = opening ? new FilmAudio(cut, .35) : new FilmAudio(duration);

  function keys(start: number, phrase: string, gain: number, step = beat) {
    phrase.split(' ').forEach((pitch, i) => {
      if (pitch !== '.') mix.piano(start + step * i, pitch, gain * (i % 2 ? .78 : 1), i % 2 ? .17 : -.17);
    });
  }

  function chord(t: number, notes: string, gain: number, length = bar) {
    notes.split(' ').forEach((note, i) => {
      mix.strings(t + i * .014, note, length - .2, gain * (i === 0 ? 1.4 : .8), [0, .33, -.29, .57, -.58][i]);
    });
  }

  function drum(t: number, gain: number) {
    mix.tone(t, 86, 1.55, .37 * gain, 0, 32);
    mix.tone(t, 194, .44, .12 * gain, 0, 72);
    mix.noise(t, 390, .72, .35 * gain);
    mix.noise(t + .015, 1450, .23, .1 * gain, .004, .2);
  }

  function wheels(t: number, count: number, gain: number) {
    mix.noise(t, 110, count * 2 * beat, gain * .2, .28, 0, 255);
    for (let i = 0; i < count; i++) {
      for (const [offset, strength] of [[0, 1], [.22, .77], [1, .59], [1.22, .45]]) {
        const at = t + (2 * i + offset) * beat, v = gain * strength;
        mix.noise(at, 530, .18, .23 * v, .002, i % 2 ? .28 : -.28);
        mix.noise(at, 2400, .1, .063 * v);
        mix.tone(at, 191, .25, .055 * v, 0, 85);
      }
    }
  }

  function whistle(t: number, level: number) {
    for (const note of ['D4', 'F4', 'A4', 'C5']) mix.strings(t, note, 1.05, .03 * level, -.26, true);
    mix.noise(t, 920, 2.8, .045 * level, .3, -.36, 620);
  }

  // Hanover Street. First teach the audience what a reply sounds like.
  knocks.forEach((t, i) => mix.knock(t, i % 3 === 2, i >= 3));
  mix.noise(0, 365, 6.4, .025, .45);
  mix.piano(.08, 'A4', .078);
  keys(2.5, 'D5 . E5 F5 . E5', .089);
  chord(2.5, 'D3 A3 F4', .028, 3.55);

  // Solace's public signature and a power-down that falls out of tune.
  for (const [i, f] of [740, 1108.73, 987.77].entries()) {
    const t = 6.34 + .225 * i;
    mix.tone(t, f, 2.2, .09);
    mix.tone(t, f * 2.012, .94, .024);
  }
  mix.noise(5.9, 240, 5, .06, .33, 0, 480);
  mix.tone(9.65, 147, 2.1, .12, 0, 31, .22);
  [9.65, 9.96, 10.3].forEach(t => mix.noise(t, 800, .22, .2));
  drum(10.4, .86);
  if (opening) return mix.render();

  // The wharf. Distant water, a low rotor and the beam swinging around.
  mix.noise(cut, 600, 11.2, .087, 1.5, -.4, 1200);
  mix.noise(13.4, 3100, 10.5, .036, 1.4, .4, 900);
  chord(12.5, 'D2 A2 E3', .044, 5);
  mix.tone(14.2, 87, 4, .14, .25, 166, 2.9);
  mix.noise(15.45, 97, 2.65, .23, 2.01, 0, 1480);
  drum(17.5, 1);
  chord(17.5, 'Bb1 F3 A3 D4', .06);
  chord(20, 'D2 A2 F3 E4', .051, 3.55);
  keys(20, 'A4 . D5 E5 F5', .13);

  // Wren's photograph, the promised train and the empty station.
  chord(23.75, 'Bb1 F3 A3 D4', .043, 3.75);
  keys(23.75, 'F4 A4 . C5 . A4', .094);
  whistle(26.45, .84);
  wheels(27.5, 3, .68);
  drum(27.5, .6);
  chord(27.5, 'F2 C3 A3 C4 G4', .046);
  chord(30, 'E2 G3 C4 E4', .041, 1.3);
  mix.noise(29.5, 120, 2, .28, 1.68, .3, 2200);
  mix.piano(31.25, 'D3', .19, 0, 7);
  mix.piano(31.27, 'A4', .08, .24, 7);
  mix.noise(31.25, 800, 4.4, .056, .49, -.5, 360, 3);

  // Long Pond. A string quartet gathers around the piano, one part at a time.
  const road = [
    'D2 A3 D4 F4', 'C2 G3 C4 E4', 'Bb1 F3 A3 D4', 'F2 A3 C4 F4',
    'G2 D3 Bb3 F4', 'A2 E3 A3 C4', 'Bb1 F3 A3 D4', 'C2 G3 C4 E4',
  ];
  keys(35, 'A4 D5 E5 F5 E5 . D5 C5 D5 . . A4 C5 . A4 .', .142);
  keys(45, 'G4 Bb4 D5 . A4 C5 E5 . F5 E5 D5 A4 C5 . E5 G5', .107);
  road.forEach((voicing, i) => {
    const t = 35 + i * bar;
    chord(t, voicing, .032 + i * .003);
    const notes = voicing.split(' ');
    mix.piano(t, notes[0], .14, -.07);
    if (i >= 2) {
      [1, 2, 3, 2, 1, 2, 3, 2].forEach((n, j) =>
        mix.piano(t + j * beat / 2 + .023, notes[n], j % 4 ? .048 : .068, j % 2 ? .38 : -.36, 1.75));
    }
  });
  mix.noise(34, 220, 5.9, .055, 1.09, .57, 1900);
  mix.noise(43.9, 770, .37, .22);
  mix.tone(43.9, 395, .38, .1);
  // The cedar gives way.
  for (let i = 0; i < 6; i++) mix.noise(44.55 + .026 * i, 1670 - 110 * i, .13, .21, .003, i * .12 - .3);
  // Pencil strokes follow the two lines across the grain.
  for (const line of [44.92, 45.55]) {
    [.0, .044, .13, .25, .29, .4, .49].forEach((t, i) =>
      mix.noise(line + t, i % 2 ? 4300 : 2600, i % 2 ? .12 : .09, .026, .018, i * .05 - .15, 1700));
  }
  wheels(47.5, 4, .48);
  mix.noise(53.9, 210, 1.65, .19, 1.08, -.28, 3300);

  // The pass. A double-time ostinato against a long horn line. The rail joints
  // take over the backbeat, then disappear abruptly with the rest of the score.
  const run = [
    'D2 A2 D3 F3 A3', 'Bb1 F2 D3 F3 A3', 'F2 C3 F3 A3 C4', 'C2 G2 E3 G3 C4',
    'G2 D3 G3 Bb3 D4', 'Bb1 F2 D3 F3 A3', 'A1 E3 A3 C#4 E4',
  ];
  const melody = ['A3 D4 E4 F4', 'E4 . D4 .', 'C4 F4 G4 A4', 'G4 . E4 .', 'D4 G4 A4 Bb4', 'A4 F4 D4 F4', 'E4 . C#4 .'];
  run.forEach((voicing, i) => {
    const t = 55 + i * bar, notes = voicing.split(' ');
    chord(t, voicing, .052 + i * .003);
    const phrase = melody[i].split(' ');
    phrase.forEach((n, j) => {
      if (n !== '.') mix.strings(t + j * beat, n, phrase[j + 1] === '.' ? 1.12 : .56, .106, -.13, true);
    });
    [2, 1, 3, 2, 4, 2, 3, 1].forEach((n, j) => {
      const at = t + j * beat / 2;
      mix.strings(at, notes[n], .165, j % 2 ? .069 : .098, -.28);
      if (i >= 2) mix.piano(at, notes[4 - j % 3], .061, .46, 1.3);
    });
    drum(t, .94);
    drum(t + beat * 2, .66);
    if (i >= 3) drum(t + beat * 3.5, .48);
  });
  // Violins pick up the horn line over the auditorium, then sustain above the train.
  const violins = 'G5 . E5 . D5 G5 A5 Bb5 A5 F5 D5 F5 E5 . C#5 .'.split(' ');
  violins.forEach((note, i) => {
    if (note !== '.') mix.strings(62.5 + i * beat, note, violins[i + 1] === '.' ? 1.17 : .58, .035, .38);
  });
  mix.noise(56.37, 105, 2.5, .48, .14, .33, 54);
  wheels(57.5, 12, .76);
  whistle(67.8, .88);
  mix.noise(68.75, 330, 3.9, .31, 2.58, 0, 3400);
  drum(72.5, 1.1);
  mix.noise(72.49, 5100, .9, .17, .09, -.26, 760);
  mix.noise(73.75, 480, 6.4, .018, .3);

  // One back. The same tune resolves this time in D major.
  chord(80, 'D2 A2 F#3 A3 E4', .061);
  chord(82.5, 'G2 D3 F#3 B3 D4', .054);
  chord(85, 'A2 E3 G3 D4', .039);
  chord(87.5, 'D2 A3 D4 F#4', .024, 1.93);
  drum(80, .66);
  keys(80, 'A4 D5 E5 F#5 . E5 D5 B4 A4 . E4 A4 D4', .142);
  mix.noise(79.91, 2400, 8, .044, .47, .48, 220);
  return mix.render();
}
