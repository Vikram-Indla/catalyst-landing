import { nth } from "@/shared/functions/list/list";

import { clamp01, lerp, ramp } from "./easing";

interface Moment {
  readonly at: number;
  readonly module: number;
  readonly rest: number;
}

const settled = 0.55;
const leaving = 0.82;

/**
 * The time of one story, told in steps that each take the same length of scrolling. A step's picture forms, then all but
 * stands still while its words are read, and then it makes way for the next. `restOf` is the moment that stands for a
 * step when motion is reduced.
 */
export class Timeline {
  constructor(
    private readonly steps: readonly Moment[],
    readonly length: number,
  ) {}

  get count(): number {
    return this.steps.length;
  }

  timeAt(share: number): number {
    const place = clamp01(share) * this.steps.length;
    const index = Math.min(this.steps.length - 1, Math.floor(place));
    const { at, rest } = nth(this.steps, index);
    const next = this.steps[index + 1]?.at ?? this.length;
    const k = place - index;
    const still = lerp(rest, next, 0.12);
    if (k < settled) return lerp(at, rest, k / settled);
    if (k < leaving) return lerp(rest, still, ramp(k, settled, leaving));
    return lerp(still, next, ramp(k, leaving, 1));
  }

  stepAt(t: number): number {
    return this.steps.findLastIndex(({ at }) => t >= at);
  }

  restOf(step: number): number {
    return nth(this.steps, step).rest;
  }

  startOf(module: number): number {
    return this.steps.find((step) => step.module === module)?.at ?? this.length;
  }

  passedOf(module: number, t: number): number {
    return ramp(t, this.startOf(module), this.startOf(module + 1));
  }

  shareOf(module: number): number {
    const first = this.steps.findIndex((step) => step.module === module);
    return ((first === -1 ? this.steps.length : first) + 0.1) / this.steps.length;
  }
}
