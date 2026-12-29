import { nth } from "@/shared/functions/list/list";

import { ramp } from "./easing";

/** The story's length. One unit is about a screen of scrolling. */
export const storyLength = 11;

/** How many pieces of work the goal has. */
export const pieceCount = 6;

/**
 * When each step's words appear, which module it belongs to (8 is the result), and the moment that stands for it when
 * motion is reduced. The words themselves are `steps` in `messages/<language>/story.json`.
 */
export const steps = [
  { at: 0, module: 0, rest: 0.5 },
  { at: 0.95, module: 0, rest: 1.7 },
  { at: 1.95, module: 1, rest: 2.36 },
  { at: 2.42, module: 1, rest: 2.8 },
  { at: 2.98, module: 2, rest: 3.6 },
  { at: 3.92, module: 2, rest: 4.79 },
  { at: 4.98, module: 3, rest: 5.195 },
  { at: 5.4, module: 3, rest: 5.58 },
  { at: 5.98, module: 4, rest: 6.2 },
  { at: 6.42, module: 4, rest: 6.9 },
  { at: 7, module: 5, rest: 7.4 },
  { at: 7.48, module: 5, rest: 7.86 },
  { at: 7.98, module: 6, rest: 8.36 },
  { at: 8.44, module: 6, rest: 8.86 },
  { at: 8.96, module: 7, rest: 9.42 },
  { at: 9.5, module: 7, rest: 9.86 },
  { at: 9.98, module: 8, rest: storyLength },
] as const;

/** The step whose words are on screen. */
export function stepAt(t: number): number {
  return steps.findLastIndex(({ at }) => t >= at);
}

/** The moment a module's part of the story begins. */
export function moduleStart(module: number): number {
  return steps.find((step) => step.module === module)?.at ?? storyLength;
}

/** How much of a module's part of the story has passed, 0 to 1. */
export function moduleShare(module: number, t: number): number {
  return ramp(t, moduleStart(module), moduleStart(module + 1));
}

/** The moment that stands for a step when motion is reduced. */
export function restOf(step: number): number {
  return nth(steps, step).rest;
}
