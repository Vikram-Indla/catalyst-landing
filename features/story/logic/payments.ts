import { lerp, ramp } from "./easing";

function smooth(value: number): number {
  return value * value * (3 - 2 * value);
}

/** Payment time in seconds along the evening: steady, then the slowdown, then steady again. */
export function secondsAt(k: number): number {
  const hump = smooth(ramp(k, 0.4, 0.58)) * (1 - smooth(ramp(k, 0.72, 0.86)));
  return 0.8 + Math.sin(k * 60) * 0.07 + hump * (7.1 + Math.sin(k * 90) * 0.35);
}

/** The part of the evening that is slow. */
export const slowPart = { from: 0.42, to: 0.84 } as const;

/** How much of the evening the line shows. */
export function eveningAt(t: number): number {
  return lerp(0.3, 1, ramp(t, 6.98, 7.78));
}

/** The minutes an incident of this kind may take. */
export const minutesAllowed = 60;

/** The minutes left to fix it. */
export function minutesLeft(t: number): number {
  return lerp(minutesAllowed, 22, ramp(t, 7.3, 7.7));
}
