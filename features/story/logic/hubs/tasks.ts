import { nth } from "@/shared/functions/list/list";

import { ramp } from "../easing";

interface TaskPlace {
  readonly person: number;
  readonly row: number;
}

interface Task {
  readonly before: TaskPlace;
  readonly after: TaskPlace;
  readonly isLate: boolean;
}

const heaps = [3, 9, 6, 2] as const;
const moved = [
  { from: 1, person: 0 },
  { from: 1, person: 0 },
  { from: 1, person: 3 },
  { from: 1, person: 3 },
  { from: 2, person: 3 },
] as const;

/** How many tasks a full day holds, and everyone's share once the work is spread. */
export const share = 5;

function heapOf(person: number, count: number): readonly Task[] {
  return Array.from({ length: count }, (_, row) => {
    const before = { person, row };
    return { before, after: before, isLate: person === 1 ? row < 4 : person === 2 && row === 0 };
  });
}

function spread(): readonly Task[] {
  const tasks = heaps.flatMap((count, person) => heapOf(person, count));
  const free: number[] = [...heaps];
  return tasks.map((task) => {
    if (task.before.row < share) return task;
    const nthOver = task.before.row - share + (task.before.person === 2 ? 4 : 0);
    const { person } = nth(moved, nthOver);
    const row = nth(free, person);
    free[person] = row + 1;
    return { ...task, after: { person, row } };
  });
}

/** The twenty tasks: whose they are on Sunday, whose they are once the work is spread, and which are overdue. */
export const tasks = spread();

/** The day of the week each of the second person's nine tasks falls on, and its place in that day. */
export const week: readonly TaskPlace[] = [
  ...Array.from({ length: 6 }, (_, row) => ({ person: 0, row })),
  { person: 1, row: 0 },
  { person: 2, row: 0 },
  { person: 4, row: 0 },
];

/** Overdue tasks from Sunday to Thursday. */
export const late: readonly number[] = [5, 4, 2, 1, 0];

/** How many of the twenty are done on the last day. */
export function doneAt(t: number): number {
  return Math.round(ramp(t, 5.1, 5.55) * tasks.length);
}
