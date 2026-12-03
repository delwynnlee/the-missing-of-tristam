// TEMP · M1 synthesized whistles. Durations follow execution/05, “Tunables”; synthesis follows
// execution/08, “Placeholder synthesis”. The listener reuses the answer take.
const SHORT_MS = 140;
const LONG_MS = 520;
export const NOTE_GAP_MS = 110;
export const WHISTLE_MS = SHORT_MS * 2 + LONG_MS + NOTE_GAP_MS * 2;
export const REPLY_DELAY_MS = 350;
export const COPY_DELAY_MS = 500;
export const INTAKE_DELAY_MS = 250;

export const CALL = [
  { hz: 740, ms: SHORT_MS },
  { hz: 831, ms: SHORT_MS },
  { hz: 932, ms: LONG_MS },
] as const;

export const ANSWER = [
  { hz: 932, ms: LONG_MS, breakAt: 0.55 },
  { hz: 831, ms: SHORT_MS },
  { hz: 740, ms: SHORT_MS },
] as const;

export const BREAK_MS = 35;

export function whistleSamples(
  notes: typeof CALL | typeof ANSWER,
  sampleRate: number,
): Float32Array {
  const clip = new Float32Array(Math.round((WHISTLE_MS * sampleRate) / 1000));
  let startMs = 0;
  const tau = 2 * Math.PI;
  for (const note of notes) {
    const offset = Math.round((startMs * sampleRate) / 1000);
    const end = Math.round(((startMs + note.ms) * sampleRate) / 1000);
    const cut = "breakAt" in note ? note.ms * note.breakAt : undefined;
    let phase = 0;
    for (let i = offset; i < end; i++) {
      const seconds = (i - offset) / sampleRate;
      const ms = seconds * 1000;
      let envelope = Math.min(1, ms / 15, (note.ms - ms) / 40);
      if (cut !== undefined) {
        // Feather both edges of the 35 ms gap; neither edge clicks.
        const edge = Math.max(cut - ms, ms - cut - BREAK_MS, 0);
        envelope *= Math.min(1, edge / 5);
      }
      const vibrato = Math.sin(tau * 5 * seconds) * 10;
      phase += (tau * note.hz * 2 ** (vibrato / 1200)) / sampleRate;
      const tone =
        Math.sin(phase) +
        0.16 * Math.sin(2 * phase) +
        0.05 * Math.sin(3 * phase);
      clip[i] = tone * envelope * 0.23;
    }
    startMs += note.ms + NOTE_GAP_MS;
  }
  return clip;
}
