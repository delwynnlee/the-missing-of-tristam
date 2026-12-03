import {
  ANSWER,
  CALL,
  COPY_DELAY_MS,
  INTAKE_DELAY_MS,
  whistleSamples,
} from "../content/cues/house-call";
import { TICKS_PER_SECOND, type SimEvent } from "../sim";

function footstep(sampleRate: number, variant: number) {
  const clip = new Float32Array(Math.ceil(sampleRate * 0.1));
  let phase = 0;
  for (let i = 0; i < clip.length; i++) {
    const t = i / sampleRate;
    phase +=
      (2 * Math.PI * (48 + (92 + variant * 8) * Math.exp(-35 * t))) /
      sampleRate;
    clip[i] =
      Math.min(1, t / 0.004) *
      Math.exp(-50 * t) *
      (Math.sin(phase) + 0.22 * Math.sin(3 * phase)) *
      0.085;
  }
  return clip;
}

function intake(sampleRate: number) {
  const duration = (COPY_DELAY_MS - INTAKE_DELAY_MS) / 1000;
  const clip = new Float32Array(Math.round(duration * sampleRate));
  let seed = 11;
  for (let i = 0; i < clip.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const noise = seed / 0x80000000 - 1;
    clip[i] = noise * Math.sin((i / clip.length) * Math.PI) ** 2 * 0.23;
  }
  return clip;
}

// Sound originates in the simulation. This mixer never schedules the reply
// or decides that a copy happened; it only renders events it has been given.
export class RoomAudio {
  private context?: AudioContext;
  private master?: GainNode;
  private enabled = false;
  private paused = false;
  private clockOrigin?: number;
  private buffers = new Map<string, AudioBuffer>();
  private voices = new Set<AudioBufferSourceNode>();

  async setEnabled(enabled: boolean): Promise<boolean> {
    this.enabled = enabled;
    if (!enabled) {
      this.silence();
      return false;
    }
    try {
      if (!this.context) {
        this.context = new AudioContext({ latencyHint: "interactive" });
        this.master = this.context.createGain();
        this.master.connect(this.context.destination);
      }
      // Called by a user gesture. Leave a paused room silent on unlock.
      await this.context.resume();
      this.updateLevel();
      return this.enabled;
    } catch {
      this.enabled = false;
      this.silence();
      return false;
    }
  }

  setPaused(paused: boolean): void {
    if (paused === this.paused) return;
    this.paused = paused;
    if (paused) {
      this.silence();
    } else {
      this.updateLevel();
      if (this.enabled && this.context?.state === "suspended") {
        void this.context.resume().catch(() => {});
      }
    }
  }

  private updateLevel(): void {
    if (this.master)
      this.master.gain.value = this.enabled && !this.paused ? 0.85 : 0;
  }

  private silence(): void {
    this.clockOrigin = undefined;
    this.updateLevel();
    for (const voice of this.voices) voice.stop();
    this.voices.clear();
  }

  play(event: SimEvent, simTick = event.tick): void {
    const ctx = this.context;
    if (
      !ctx ||
      ctx.state !== "running" ||
      !this.master ||
      !this.enabled ||
      this.paused
    )
      return;
    if (event.kind !== "footstep" && event.kind !== "sound") return;
    const cue = event.cue;
    const take =
      cue === "stair_copy"
        ? "door_reply"
        : cue === "footstep"
          ? `footstep-${event.variant}`
          : cue;
    let buffer = this.buffers.get(take);
    if (!buffer) {
      let samples: Float32Array;
      if (take === "door_reply")
        samples = whistleSamples(ANSWER, ctx.sampleRate);
      else if (take === "house_call")
        samples = whistleSamples(CALL, ctx.sampleRate);
      else if (take === "listener_breath") samples = intake(ctx.sampleRate);
      else if (event.kind === "footstep")
        samples = footstep(ctx.sampleRate, event.variant);
      else return;
      buffer = ctx.createBuffer(1, samples.length, ctx.sampleRate);
      buffer.getChannelData(0).set(samples);
      this.buffers.set(take, buffer);
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const panner = ctx.createStereoPanner();
    panner.pan.value = event.pan;
    let filter: BiquadFilterNode | undefined;
    if (cue === "door_reply" || cue === "listener_breath") {
      filter = ctx.createBiquadFilter();
      filter.type = cue === "door_reply" ? "lowpass" : "bandpass";
      filter.frequency.value = cue === "door_reply" ? 1150 : 1900;
      filter.Q.value = 0.75;
      source.connect(filter).connect(panner);
    } else {
      source.connect(panner);
    }
    panner.connect(this.master);
    this.voices.add(source);
    source.onended = () => {
      this.voices.delete(source);
      source.disconnect();
      filter?.disconnect();
      panner.disconnect();
    };

    // Anchor to simulation time so notes from successive frames keep their
    // relative timing. Re-anchor after a browser stall or a debug clock jump.
    const origin = ctx.currentTime - simTick / TICKS_PER_SECOND;
    if (
      this.clockOrigin === undefined ||
      Math.abs(origin - this.clockOrigin) > 0.12
    ) {
      this.clockOrigin = origin;
    }
    source.start(
      Math.max(
        ctx.currentTime,
        this.clockOrigin + event.tick / TICKS_PER_SECOND + 0.05,
      ),
    );
  }
}
