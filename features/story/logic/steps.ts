import { Timeline } from "./timeline";

/** The story's length, in its own time. */
export const storyLength = 11;

const steps = [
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

/**
 * When each step's words appear, which chapter it belongs to (0 to 3 are STRATA's four parts, 4 is the everyday work and
 * 5 the result), and the moment that stands for it when motion is reduced. The words themselves are `steps` in
 * `messages/<language>/story.json`.
 */
export const strataTime = new Timeline(steps, storyLength);
