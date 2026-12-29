import { nth } from "@/shared/functions/list/list";

import { clamp01, lerp, ramp } from "./easing";

/** The story's length, in its own time. */
export const storyLength = 11;

/**
 * When each step's words appear, which chapter it belongs to (0 to 3 are STRATA's four parts, 4 is the everyday work and
 * 5 the result), and the moment that stands for it when motion is reduced. The words themselves are `steps` in
 * `messages/<language>/story.json`.
 */
export const steps = [
  { at: 0, module: 0, rest: 0.5 },
  { at: 0.95, module: 0, rest: 1.5 },
  { at: 1.6, module: 0, rest: 1.8 },
  { at: 2.26, module: 1, rest: 2.8 },
  { at: 2.96, module: 1, rest: 3.36 },
  { at: 3.38, module: 1, rest: 3.7 },
  { at: 3.86, module: 1, rest: 4.5 },
  { at: 4.64, module: 2, rest: 5.14 },
  { at: 5.26, module: 2, rest: 5.46 },
  { at: 5.5, module: 2, rest: 5.86 },
  { at: 5.96, module: 2, rest: 6.55 },
  { at: 6.76, module: 3, rest: 7.2 },
  { at: 7.3, module: 3, rest: 7.61 },
  { at: 7.62, module: 3, rest: 8 },
  { at: 8.1, module: 3, rest: 8.78 },
  { at: 8.92, module: 4, rest: 9.5 },
  { at: 9.98, module: 5, rest: storyLength },
] as const;

const settled = 0.55;
const leaving = 0.82;

/**
 * The story's time at a share of the scroll. Every step gets the same length of scrolling: its picture forms, then all
 * but stands still while its words are read, and then it makes way for the next.
 */
export function timeAt(share: number): number {
  const place = clamp01(share) * steps.length;
  const index = Math.min(steps.length - 1, Math.floor(place));
  const { at, rest } = nth(steps, index);
  const next = steps[index + 1]?.at ?? storyLength;
  const k = place - index;
  const still = lerp(rest, next, 0.12);
  if (k < settled) return lerp(at, rest, k / settled);
  if (k < leaving) return lerp(rest, still, ramp(k, settled, leaving));
  return lerp(still, next, ramp(k, leaving, 1));
}

/** The step whose words are on screen. */
export function stepAt(t: number): number {
  return steps.findLastIndex(({ at }) => t >= at);
}

/** The moment a chapter of the story begins. */
export function moduleStart(module: number): number {
  return steps.find((step) => step.module === module)?.at ?? storyLength;
}

/** How much of a chapter has passed, 0 to 1. */
export function moduleShare(module: number, t: number): number {
  return ramp(t, moduleStart(module), moduleStart(module + 1));
}

/** The moment that stands for a step when motion is reduced. */
export function restOf(step: number): number {
  return nth(steps, step).rest;
}

/** The share of the scroll at which a chapter begins, once its first words are up. */
export function shareOf(module: number): number {
  const first = steps.findIndex((step) => step.module === module);
  return ((first === -1 ? steps.length : first) + 0.1) / steps.length;
}
