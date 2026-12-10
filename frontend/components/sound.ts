// UI sounds made in code with the Web Audio API: no audio files, no library.
// shortcut: test only (wired to "See my projects"); no mute toggle yet and no CLAUDE.md rule. Add both before using it more widely.

let ctx: AudioContext | null = null;

// A short sine "blip" that drops an octave and fades out.
function blip(freq: number, ms: number, volume: number) {
  ctx ??= new AudioContext();
  // Browsers keep audio suspended until the visitor's first click or tap; this resumes it after that.
  if (ctx.state === "suspended") void ctx.resume();
  const start = ctx.currentTime;
  const end = start + ms / 1000;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.setValueAtTime(freq, start);
  osc.frequency.exponentialRampToValueAtTime(freq / 2, end);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, end);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(end);
}

export const playHover = () => blip(1800, 40, 0.03); // high, very short, quiet
export const playClick = () => blip(900, 90, 0.08); // lower, a little longer
