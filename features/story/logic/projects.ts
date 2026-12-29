import { nth, range } from "@/shared/functions/list/list";

import { lerp, ramp, span } from "./easing";

/** How many projects the goal has. */
export const projectCount = 6;

interface Dates {
  readonly plan: readonly [number, number];
  readonly forecast: readonly [number, number];
}

const dates: readonly Dates[] = [
  { plan: [0.2, 2.3], forecast: [0.2, 2.3] },
  { plan: [1.2, 3.2], forecast: [1.2, 4.7] },
  { plan: [3.5, 5.1], forecast: [5, 6.6] },
  { plan: [1.5, 3.1], forecast: [1.5, 3.1] },
  { plan: [3.7, 5.6], forecast: [5.2, 7.1] },
  { plan: [5.2, 7.2], forecast: [5.2, 7.2] },
];

/** The project the others wait for, and the projects that wait. */
export const blocker = 1;

/** The projects that cannot start before the blocker ends. */
export const blocked: readonly number[] = [2, 4];

/** How far project `n` has moved from its own calendar to the shared one. */
export function landedAt(n: number, t: number): number {
  return span(t, 2.94 + n * 0.04, 3.18 + n * 0.04);
}

/** How far the true dates have come out, 0 as claimed to 1 as they are. */
export function shownAt(t: number): number {
  return span(t, 3.38, 3.62);
}

/** How far the fix has moved the dates back. */
export function fixedAt(t: number): number {
  return span(t, 3.96, 4.2);
}

/** The start and end of project `n` as they stand now. */
export function datesAt(n: number, t: number): readonly [number, number] {
  const { plan, forecast } = nth(dates, n);
  const slip = shownAt(t) * (1 - fixedAt(t));
  return [lerp(plan[0], forecast[0], slip), lerp(plan[1], forecast[1], slip)];
}

/** The dates project `n` was first planned for. */
export function planOf(n: number): readonly [number, number] {
  return nth(dates, n).plan;
}

/** Where today is, in months. The year moves on once the plan holds. */
export function todayAt(t: number): number {
  return lerp(2.7, 7.5, ramp(t, 4.18, 4.46));
}

/** How a project stands on the shared calendar. */
export type Standing = "claimed" | "late" | "waiting" | "done";

/** How project `n` stands: as claimed, as it truly is, and at last done. */
export function standingOf(n: number, t: number): Standing {
  if (t > 3.3 && todayAt(t) >= datesAt(n, t)[1]) return "done";
  const isSlipped = shownAt(t) > 0.5 && fixedAt(t) < 0.6;
  if (isSlipped && n === blocker) return "late";
  return isSlipped && blocked.includes(n) ? "waiting" : "claimed";
}

/** How many of the projects are done. */
export function doneAt(t: number): number {
  return range(projectCount).filter((n) => standingOf(n, t) === "done").length;
}
