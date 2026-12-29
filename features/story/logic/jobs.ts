import { nth, range } from "@/shared/functions/list/list";

import { lerp, ramp, span } from "./easing";

/** A small job: who has it and how high it lies on their pile, first and in the end. */
export interface Job {
  readonly from: number;
  readonly row: number;
  readonly to: number;
  readonly toRow: number;
}

/** The people the jobs belong to, by their initials. */
export const people = ["SA", "OK", "LM", "FN"] as const;

const heldFirst = [9, 3, 6, 2] as const;
const fairShare = 5;

function share(): readonly Job[] {
  const held: number[] = heldFirst.map((count) => Math.min(count, fairShare));
  return heldFirst.flatMap((count, from) =>
    range(count).map((row) => {
      if (row < fairShare) return { from, row, to: from, toRow: row };
      const to = held.findIndex((each) => each < fairShare);
      const toRow = nth(held, to);
      held[to] = toRow + 1;
      return { from, row, to, toRow };
    }),
  );
}

/** Twenty small jobs, nine of them on one person, and where each goes so that everyone has five. */
export const jobs = share();

/** The jobs that are late are the ones at the top of the tall piles. */
export function isLate({ row }: Job): boolean {
  return row >= fairShare;
}

/** How far a job has moved to its new owner. The highest leave first. */
export function jobMoved(job: Job, t: number): number {
  if (job.to === job.from) return 0;
  const from = 8.42 + (9 - job.row) * 0.05;
  return span(t, from, from + 0.16);
}

/** How far a job has dropped onto its first pile. */
export function jobLanded({ row, from }: Job, t: number): number {
  const start = 8.04 + row * 0.022 + from * 0.01;
  return span(t, start, start + 0.12);
}

/** How many jobs a person has. */
export function heldBy(person: number, t: number): number {
  return jobs.reduce((sum, job) => {
    const here = ramp(t, 8.1 + job.row * 0.022, 8.16 + job.row * 0.022);
    const [before, after] = [job.from === person ? 1 : 0, job.to === person ? 1 : 0];
    return sum + here * lerp(before, after, jobMoved(job, t));
  }, 0);
}

/** How many jobs are late. */
export function lateAt(t: number): number {
  return jobs.filter(isLate).reduce((sum, job) => sum + 1 - jobMoved(job, t), 0);
}
