import { audio } from '../audio';
import { canSpeak, speak, stopSpeech } from '../speech';
import { announcement, film } from './film';
import { cut, duration, score } from './score';

const element = (id: string) => document.getElementById(id)!;
const button = (id: string) => element(id) as HTMLButtonElement;
const player = element('player'), screen = element('screen'), poster = element('poster');
const watch = button('watch'), toggle = button('toggle'), sound = button('sound');
const expand = button('expand'), captions = button('captions'), caption = element('caption');
const seek = element('seek') as HTMLInputElement;
const status = element('status');

let showing = false, playing = false, muted = false, cc = true;
let position = 0, origin = 0, frame = 0, hideTimer = 0;
let picture: Awaited<ReturnType<typeof film>>;
let opening: AudioBuffer | undefined, fullMix: AudioBuffer | undefined;
const sources: AudioBufferSourceNode[] = [];

function silentPlayback() {
  for (const source of sources) source.stop();
  sources.length = 0;
  opening = undefined;
  origin = performance.now() / 1000 - position;
  muted = true;
  sound.hidden = true;
}

// Prepare silently behind the poster. The user's gesture unlocks the output context.
async function prepareSound() {
  if (typeof OfflineAudioContext === 'undefined' || typeof AudioContext === 'undefined') return;
  opening = await score(true);
  score().then(mix => {
    fullMix = mix;
    if (!playing || !opening) return;
    if (position >= cut) origin = clock() - position;
    queue(mix, Math.max(cut, position));
  }).catch(silentPlayback);
}

const ready = Promise.all([
  film(document.querySelector('canvas')!, element('words'), element('title')),
  prepareSound().catch(silentPlayback),
]).catch(() => null);

const clock = () => audio.ready && opening ? audio.ctx.currentTime : performance.now() / 1000;
const time = (t: number) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');

function queue(mix: AudioBuffer, at: number) {
  const source = audio.ctx.createBufferSource();
  source.buffer = mix;
  source.connect(audio.musicBus);
  source.start(origin + at, at);
  sources.push(source);
}

function icon(control: HTMLButtonElement, alt: boolean, label: string, shortcut: string) {
  control.classList.toggle('alt', alt);
  control.setAttribute('aria-label', label);
  control.title = label + ' (' + shortcut + ')';
}

function reveal() {
  player.classList.remove('clean');
  clearTimeout(hideTimer);
  if (playing) {
    hideTimer = window.setTimeout(() => {
      if (!player.querySelector(':focus-visible')) player.classList.add('clean');
    }, 2100);
  }
}

let speaking = false, blip = -1;
function stopLine() {
  if (speaking) stopSpeech();
  speaking = false;
  blip = -1;
}

function draw() {
  element('waiting').hidden = !playing || !opening || !!fullMix || position < cut;
  const text = picture.draw(position);
  const { start, end, voice } = announcement;
  const onAir = position >= start && position < end;
  if (onAir && playing && !muted) {
    const since = position - start;
    if (canSpeak(voice)) {
      if (!speaking && since < .35) {
        speak(voice, announcement.text);
        speaking = true;
      }
    } else if (since < 2.8 && blip < Math.floor(since * 5)) {
      blip = Math.floor(since * 5);
      audio.talk(voice);
    }
  } else stopLine();

  // Always show the announcement when speech isn't playing, including a mid-line seek.
  caption.hidden = !text || (!cc && !(onAir && !speaking));
  if (caption.textContent !== text) caption.textContent = text;
  seek.valueAsNumber = position;
  seek.style.setProperty('--progress', (position * 100 / duration) + '%');
  const elapsed = time(position);
  if (element('elapsed').textContent !== elapsed) {
    element('elapsed').textContent = elapsed;
    seek.setAttribute('aria-valuetext', elapsed + ' of ' + time(duration));
  }
}

function readTime() {
  // An immediate skip past the opening waits at the requested frame for the mix.
  if (opening && !fullMix) return Math.max(position, Math.min(cut, clock() - origin));
  return Math.min(duration, clock() - origin);
}

function finish() {
  pause();
  showing = false;
  player.dataset.state = 'ended';
  screen.hidden = element('transport').hidden = true;
  poster.hidden = false;
  watch.querySelector('span')!.textContent = 'Replay trailer';
}

function tick() {
  position = readTime();
  if (position >= duration) return finish();
  draw();
  frame = requestAnimationFrame(tick);
}

function pause() {
  if (!playing) return;
  position = readTime();
  for (const source of sources) source.stop();
  sources.length = 0;
  stopLine();
  cancelAnimationFrame(frame);
  playing = false;
  player.dataset.state = 'paused';
  icon(toggle, false, 'Play', 'Space');
  reveal();
  draw();
}

function play(fromPoster = false) {
  if (position >= duration) position = 0;
  origin = clock() - position;
  if (opening && audio.ready) {
    void audio.ctx.resume().catch(silentPlayback);
    if (fullMix) queue(fullMix, position);
    else if (position < cut) queue(opening, position);
  }
  playing = true;
  player.dataset.state = 'playing';
  icon(toggle, true, 'Pause', 'Space');
  tick();
  if (fromPoster) player.classList.add('clean');
  else reveal();
}

async function start() {
  if (watch.disabled || showing) return;
  watch.disabled = true;
  status.textContent = 'Preparing the trailer…';
  if (typeof AudioContext !== 'undefined' && !sound.hidden) {
    try {
      audio.init();
      audio.master.gain.value = muted ? 0 : 1;
      void audio.ctx.resume().catch(silentPlayback);
    } catch { silentPlayback(); }
  }
  const assets = await ready;
  if (!assets) {
    status.textContent = 'The trailer couldn’t load. Check your connection and try again.';
    watch.querySelector('span')!.textContent = 'Reload';
    watch.onclick = () => location.reload();
    watch.disabled = false;
    return;
  }
  [picture] = assets;
  if (!opening || !audio.ready || sound.hidden) silentPlayback();
  status.textContent = '';
  watch.disabled = false;
  showing = true;
  poster.hidden = true;
  screen.hidden = element('transport').hidden = false;
  picture.resize();
  play(true);
  if (document.hidden) pause();
}

let dragging = false, resumeAfterDrag = false;
function jump(t: number) {
  const resume = playing;
  pause();
  position = Math.max(0, Math.min(duration, t));
  draw();
  if (!dragging && position >= duration) return finish();
  if (resume) play();
  reveal();
}

function togglePlay() {
  if (!showing) watch.click();
  else if (playing) pause();
  else play();
}

watch.onclick = start;
toggle.onclick = screen.onclick = togglePlay;
button('restart').onclick = () => jump(0);
sound.onclick = () => {
  muted = !muted;
  if (audio.ready) audio.master.gain.setTargetAtTime(muted ? 0 : 1, audio.ctx.currentTime, .012);
  if (muted) stopLine();
  icon(sound, muted, muted ? 'Unmute' : 'Mute', 'M');
  if (showing) draw();
  reveal();
};
captions.onclick = () => {
  cc = !cc;
  captions.setAttribute('aria-pressed', String(cc));
  if (showing) draw();
  reveal();
};

seek.onpointerdown = () => {
  dragging = true;
  resumeAfterDrag = playing;
  pause();
};
seek.oninput = () => jump(seek.valueAsNumber);
function finishDrag() {
  if (!dragging) return;
  dragging = false;
  if (position >= duration) finish();
  else if (resumeAfterDrag && !playing) play();
  resumeAfterDrag = false;
}
window.addEventListener('pointerup', finishDrag);
window.addEventListener('pointercancel', finishDrag);

expand.hidden = !document.fullscreenEnabled;
expand.onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await player.requestFullscreen();
  } catch {
    // Some embedded browsers expose the API but disallow fullscreen in a frame.
    expand.hidden = !document.fullscreenElement;
  }
};
document.addEventListener('fullscreenchange', () => {
  const full = !!document.fullscreenElement;
  icon(expand, full, full ? 'Exit fullscreen' : 'Fullscreen', 'F');
  reveal();
});
window.addEventListener('resize', () => {
  if (showing) { picture.resize(); draw(); }
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { dragging = resumeAfterDrag = false; pause(); }
});
window.addEventListener('pagehide', pause);
player.addEventListener('click', e => { if (e.target === player) reveal(); });
player.addEventListener('pointermove', reveal);
player.addEventListener('focusin', reveal);
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === ' ' && e.target instanceof HTMLButtonElement) return;
  switch (e.key.toLowerCase()) {
    case ' ': case 'k': togglePlay(); break;
    case 'm': if (!sound.hidden) sound.click(); break;
    case 'c': captions.click(); break;
    case 'f': if (!expand.hidden) expand.click(); break;
    case 'home': if (showing) jump(0); break;
    case 'arrowleft': if (showing) jump(position - 5); break;
    case 'arrowright': if (showing) jump(position + 5); break;
    default: return;
  }
  e.preventDefault();
});
