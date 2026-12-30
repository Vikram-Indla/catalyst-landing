/** Where one of the three gates stands. */
export function gateAt(gate: number): number {
  return (gate - 1) * 2.15 - 0.1;
}

/** The size of one day of the calendar. */
export const day = { wide: 0.84, tall: 0.72 } as const;

/** Where a day of the month lies on the calendar; the month begins on the first weekday. */
export function dayAt(date: number): { readonly x: number; readonly y: number } {
  return {
    x: (((date - 1) % 7) - 3) * day.wide,
    y: 0.95 - Math.floor((date - 1) / 7) * day.tall,
  };
}
