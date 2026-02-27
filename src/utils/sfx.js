let ctx = null;
let masterGain = null;

export function ensureAudio() {
  if (typeof window === "undefined") return false;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return false;

  if (!ctx) {
    ctx = new AudioContext();
    masterGain = ctx.createGain();
    masterGain.gain.value = 0.15;
    masterGain.connect(ctx.destination);
  }

  if (ctx.state === "suspended") {
    // Must be resumed from a user gesture; callers should call ensureAudio()
    // in pointer/key handlers too.
    ctx.resume().catch(() => {});
  }
  return true;
}

export function setMuted(muted) {
  if (!masterGain) return;
  masterGain.gain.value = muted ? 0 : 0.15;
}

function beep({ freq = 440, dur = 0.08, type = "square", gain = 0.7 } = {}) {
  if (!ensureAudio() || !ctx || !masterGain) return;

  const t0 = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);

  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

  osc.connect(g);
  g.connect(masterGain);
  osc.start(t0);
  osc.stop(t0 + dur + 0.01);
}

export function sfxJump() {
  beep({ freq: 620, dur: 0.07, type: "square", gain: 0.65 });
}

export function sfxPoint() {
  beep({ freq: 880, dur: 0.05, type: "triangle", gain: 0.55 });
}

export function sfxHit() {
  beep({ freq: 140, dur: 0.14, type: "sawtooth", gain: 0.75 });
}


