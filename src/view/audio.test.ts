import { expect, it } from "vitest";
import {
  ANSWER,
  CALL,
  WHISTLE_MS,
  whistleSamples,
} from "../content/cues/house-call";

it.each([44100, 48000])(
  "keeps the house-call and reply timing at %i Hz",
  (rate) => {
    const call = whistleSamples(CALL, rate);
    const answer = whistleSamples(ANSWER, rate);
    const peak = (clip: Float32Array, from: number, to: number) => {
      const samples = clip.subarray(
        Math.ceil((from * rate) / 1000),
        Math.floor((to * rate) / 1000),
      );
      return samples.reduce((p, sample) => Math.max(p, Math.abs(sample)), 0);
    };

    expect(call.length).toBe(Math.round((WHISTLE_MS * rate) / 1000));
    expect(answer.length).toBe(call.length);
    // A short first note in the call, and a long one in the reversed answer.
    expect(peak(call, 145, 245)).toBe(0);
    expect(peak(answer, 145, 245)).toBeGreaterThan(0.1);
    // The catch in Ansel's long note is audible at 55% for 35 milliseconds.
    expect(peak(answer, 260, 278)).toBeGreaterThan(0.1);
    expect(peak(answer, 286, 321)).toBe(0);
    expect(peak(answer, 330, 350)).toBeGreaterThan(0.1);
    expect(peak(answer, 525, 625)).toBe(0);
    expect(peak(call, 525, 625)).toBeGreaterThan(0.1);
  },
);
