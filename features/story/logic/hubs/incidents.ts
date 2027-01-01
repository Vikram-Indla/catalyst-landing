import { ramp, span } from "../easing";

/** How long the fix may take, and how long it took, in minutes. */
export const clock = { allowed: 240, taken: 77 } as const;

/** Sign-ins in a minute through the night: they stop, and come back. In scene units. */
export const night = {
  stops: [1.5, 1.62, 1.45, 1.58, 1.5, 1.6, 0.25, 0.05, 0.05],
  returns: [0.05, 0.05, 0.12, 0.9, 1.42, 1.55, 1.62, 1.52, 1.6],
} as const;

/** Sign-in incidents in a month, before and after the lasting fix. */
export const months: readonly number[] = [5, 6, 5, 2, 1, 1];

/** Where the three things that happened lie on the line of the night, from 0 to 1. */
export const moments: readonly number[] = [0.08, 0.62, 0.92];

/** The minutes that have passed since the alarm. */
export function passedAt(t: number): number {
  return 1 + 4 * span(t, 2, 2.4) + 21 * span(t, 3, 3.3) + (clock.taken - 26) * ramp(t, 4.05, 4.5);
}

/** Minutes as hours and minutes, the way a clock shows them. */
export function clockText(minutes: number): string {
  const whole = Math.round(minutes);
  return `${String(Math.floor(whole / 60))}:${String(whole % 60).padStart(2, "0")}`;
}
