import { nth } from "@/shared/functions/list/list";

import { ramp } from "./easing";

/** The story's length. One unit is about a screen of scrolling. */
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
  { at: 3.05, module: 1, rest: 3.7 },
  { at: 3.86, module: 1, rest: 4.5 },
  { at: 4.64, module: 2, rest: 5.14 },
  { at: 5.26, module: 2, rest: 5.86 },
  { at: 5.96, module: 2, rest: 6.55 },
  { at: 6.76, module: 3, rest: 7.2 },
  { at: 7.36, module: 3, rest: 8 },
  { at: 8.1, module: 3, rest: 8.78 },
  { at: 8.92, module: 4, rest: 9.5 },
  { at: 9.98, module: 5, rest: storyLength },
] as const;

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
