import { doneAt, fixedAt, projectCount, shownAt } from "./projects";
import { daysAt } from "./result";
import { span } from "./easing";
import type { Health } from "./strategy";

/** One of the promises the blue card shows: its figure and how it stands at a moment of the story. */
export interface Promised {
  readonly figure: (t: number) => number;
  readonly standing: (t: number) => Health;
}

/** How many days late the cable's permit is once it is on the calendar. */
export const daysLate = 45;

function licenceStanding(t: number): Health {
  if (t > 10.5) return "good";
  return t > 4.3 ? "risk" : "off";
}

/** The licence, the sea cable and the bank account, in the order of `goals` in the messages. */
export const goals: readonly Promised[] = [
  { figure: daysAt, standing: licenceStanding },
  {
    figure: (t) => daysLate * shownAt(t) * (1 - fixedAt(t)),
    standing: (t) => (shownAt(t) > 0.5 && fixedAt(t) < 0.6 ? "off" : "good"),
  },
  { figure: () => 72, standing: () => "risk" },
];

const turns = [
  { from: 2.36, goal: 1 },
  { from: 4.54, goal: 2 },
  { from: 6.62, goal: 0 },
] as const;
const turnTime = 0.24;

/** The goal on the card: it changes while the card shows its back. */
export function goalNow(t: number): number {
  return turns.reduce((shown, { from, goal }) => (t > from + turnTime / 2 ? goal : shown), 0);
}

/** How many times the card has turned over, with the way between two turns. */
export function spunAt(t: number): number {
  return turns.reduce((sum, { from }) => sum + span(t, from, from + turnTime), 0);
}

/** How much of the cable's work is done, while the card shows the cable. */
export function cableDoneAt(t: number): number {
  return goalNow(t) === 1 ? doneAt(t) / projectCount : 0;
}
