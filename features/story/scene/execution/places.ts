const calendar = { top: 0.68, pitch: 0.62, start: -1.42, month: 0.575 } as const;

/** The middle of project `n`'s row. */
export function rowOf(n: number): number {
  return calendar.top - n * calendar.pitch;
}

/** Where a moment of the year lies across the calendar, before the page's direction. */
export function acrossOf(month: number): number {
  return calendar.start + month * calendar.month;
}
