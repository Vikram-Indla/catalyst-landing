import { nth } from "@/shared/functions/list/list";

import { lerp, span } from "./easing";

/** The goal's measure over eight months, once the work is live. */
export const days = [30, 29, 26, 21, 17, 14, 12, 10] as const;

/** The days the goal asks for. */
export const targetDays = 10;

/** How far month `month` has grown, 0 to 1. */
export function monthGrown(month: number, t: number): number {
  return span(t, 10.06 + month * 0.07, 10.22 + month * 0.07);
}

/** The latest figure of the measure. */
export function daysAt(t: number): number {
  return days.reduce<number>(
    (latest, value, month) => lerp(latest, value, monthGrown(month, t)),
    nth(days, 0),
  );
}
