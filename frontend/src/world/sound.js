/** Small synthesised sounds. Off until the visitor turns them on. */
let context = null;
let enabled = false;
let lastTick = 0;

export function setSound(on) {
  enabled = on;
  if (on) {
    context ||= new AudioContext();
    context.resume();
  }
}

function tone({ from, to = from, length = 0.12, type = 'sine', volume = 0.12, delay = 0 }) {
  if (!enabled || !context) return;
  const start = context.currentTime + delay;
  const oscillator = context.createOscillator(), gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(from, start);
  oscillator.frequency.exponentialRampToValueAtTime(Math.max(30, to), start + length);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  oscillator.connect(gain).connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + length + 0.02);
}

export const sound = {
  tap: () => tone({ from: 520, to: 760, length: 0.07, volume: 0.07 }),
  pop: () => tone({ from: 260, to: 620, length: 0.1, volume: 0.1 }),
  bump: strength => {
    const now = performance.now();
    if (now - lastTick < 45) return;
    lastTick = now;
    tone({ from: 190 + Math.random() * 160, to: 90, length: 0.07, volume: Math.min(0.09, strength * 0.007) });
  },
  block: weight => {
    tone({ from: weight > 0 ? 300 : 170, to: weight > 0 ? 230 : 70, length: 0.16, type: 'triangle', volume: 0.12 + Math.min(0.12, Math.abs(weight) * 0.1) });
    tone({ from: 1400, to: 500, length: 0.03, volume: 0.04 });
  },
  verdict: mood => {
    const notes = mood > 0 ? [523, 659, 784, 1047] : mood < 0 ? [392, 330, 262] : [440, 466, 440];
    notes.forEach((from, i) => tone({ from, length: 0.24, type: 'triangle', volume: 0.1, delay: i * 0.085 }));
  },
  whoosh: () => tone({ from: 140, to: 520, length: 0.28, type: 'sine', volume: 0.05 })
};
