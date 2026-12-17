/**
 * Sound: a soft generative ambient pad + tiny UI clicks, made live with the
 * Web Audio API (no audio files to download). Off by default; remembers choice.
 */
const PREF = 'upgate-sound';
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let loop: number | null = null;
let chordIndex = 0;
let enabled = false;

// Cmaj9 → Am9 → Fmaj9 → G6/9 (gentle, hopeful)
const CHORDS = [
  [130.81, 196.0, 246.94, 293.66, 329.63],
  [110.0, 164.81, 196.0, 246.94, 261.63],
  [87.31, 130.81, 164.81, 196.0, 220.0],
  [98.0, 146.83, 196.0, 220.0, 246.94],
];

function impulse(c: AudioContext, seconds: number, decay: number) {
  const len = Math.floor(c.sampleRate * seconds);
  const buf = c.createBuffer(2, len, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  return buf;
}

function ensure() {
  if (ctx) return;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0;
  const verb = ctx.createConvolver();
  verb.buffer = impulse(ctx, 3.4, 2.4);
  const wet = ctx.createGain();
  wet.gain.value = 0.6;
  const dry = ctx.createGain();
  dry.gain.value = 0.55;
  master.connect(dry).connect(ctx.destination);
  master.connect(verb).connect(wet).connect(ctx.destination);
}

function chord() {
  if (!ctx || !master) return;
  const t = ctx.currentTime;
  const notes = CHORDS[chordIndex++ % CHORDS.length];
  notes.forEach((f, k) => {
    const o = ctx!.createOscillator();
    o.type = k % 2 ? 'sine' : 'triangle';
    o.frequency.value = f;
    o.detune.value = (Math.random() - 0.5) * 10;
    const lp = ctx!.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 900 + k * 180;
    const g = ctx!.createGain();
    const peak = 0.05 / (1 + k * 0.45);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + 2.8 + k * 0.15);
    g.gain.linearRampToValueAtTime(peak * 0.7, t + 6);
    g.gain.linearRampToValueAtTime(0, t + 10);
    o.connect(lp).connect(g).connect(master!);
    o.start(t);
    o.stop(t + 10.2);
  });
}

export function sfx(kind: 'tick' | 'pop' | 'whoosh' = 'tick') {
  if (!enabled || !ctx || !master) return;
  const t = ctx.currentTime;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = 'sine';
  const [f0, f1, dur, vol] =
    kind === 'tick' ? [1900, 1300, 0.05, 0.025] : kind === 'pop' ? [620, 260, 0.12, 0.06] : [220, 880, 0.35, 0.03];
  o.frequency.setValueAtTime(f0, t);
  o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

function setUI(on: boolean) {
  document.documentElement.classList.toggle('sound-on', on);
  document.querySelectorAll('[data-sound-toggle]').forEach((b) => b.setAttribute('aria-pressed', String(on)));
}

async function start() {
  ensure();
  if (!ctx || !master) return;
  await ctx.resume();
  enabled = true;
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 1.6);
  chord();
  if (loop) clearInterval(loop);
  loop = window.setInterval(chord, 7600);
  setUI(true);
}

function stop() {
  enabled = false;
  if (ctx && master) {
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8);
  }
  if (loop) clearInterval(loop);
  loop = null;
  setUI(false);
}

export function initSound() {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-sound-toggle]');
  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      const next = !enabled;
      try {
        localStorage.setItem(PREF, next ? 'on' : 'off');
      } catch {}
      next ? start() : stop();
    })
  );
  let pref = 'off';
  try {
    pref = localStorage.getItem(PREF) || 'off';
  } catch {}
  if (pref === 'on') {
    // Browsers need a gesture before audio — start on the first one.
    const once = () => {
      start();
      window.removeEventListener('pointerdown', once);
      window.removeEventListener('keydown', once);
    };
    window.addEventListener('pointerdown', once, { once: true });
    window.addEventListener('keydown', once, { once: true });
  }
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend();
    else if (enabled) ctx.resume();
  });
}
