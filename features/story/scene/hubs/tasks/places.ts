interface Spot {
  readonly x: number;
  readonly y: number;
}

const floor = -1.42;

/** The place of a task in someone's pile. */
export function pileAt(person: number, row: number): Spot {
  return { x: (person - 1.5) * 1.65, y: floor + row * 0.42 };
}

/** The place of a task in a day of the week. */
export function weekAt(day: number, row: number): Spot {
  return { x: (day - 2) * 1.3, y: floor - 0.4 + row * 0.56 };
}

/** How high the line of a full day is. */
export const fullDay = floor - 0.4 + 4.5 * 0.56;

/** The place of a task among those that are done. */
export function doneSpot(n: number): Spot {
  return { x: ((n % 4) - 1.5) * 1.68, y: 1.18 - Math.floor(n / 4) * 0.54 };
}
