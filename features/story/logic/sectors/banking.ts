import { range } from "@/shared/functions/list/list";

import { ramp } from "../easing";

/** The days the rule gives, the day the bank is ready, and the tests the change has passed. */
export const rule = { days: 90, ready: 82, tests: 18 } as const;

/** How many departments share the work, and how many tasks each has. */
export const work = { departments: 4, each: 6 } as const;

/** The tasks the rule becomes, each with its department and its place there. */
export const duties = range(work.departments * work.each).map((n) => ({
  n,
  department: n % work.departments,
  row: Math.floor(n / work.departments),
}));

/** The days that are left while the rule goes round by email. */
export function leftAt(t: number): number {
  return rule.days - 5 * ramp(t, 0.1, 0.9);
}

/** How many tasks are done on the last stretch. */
export function doneAt(t: number): number {
  return Math.round(ramp(t, 5.1, 5.5) * duties.length);
}

/** How many tests have passed. */
export function passedAt(t: number): number {
  return Math.round(ramp(t, 3.2, 3.46) * rule.tests);
}

/** The place of a task under its department. */
export function dutyAt(department: number, row: number) {
  return { x: (department - 1.5) * 1.68, y: 0.55 - row * 0.54 };
}
