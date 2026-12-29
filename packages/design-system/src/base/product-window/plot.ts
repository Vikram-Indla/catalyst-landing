import type { TrendContent } from "./content";

/** The drawing's size, in its own units. */
export const wide = 620;
/** The drawing's height, in its own units. */
export const tall = 290;
const edge = { side: 34, top: 30, foot: 34 } as const;
const highest = 34;

/** One point of the line. */
export interface Dot {
  readonly x: number;
  readonly y: number;
  readonly value: number;
}

/** Where everything stands in the trend's drawing; Arabic reads it from right to left. */
export function plotOf({ months, actual, target }: TrendContent, dir: "ltr" | "rtl") {
  const last = months.length - 1;
  const x = (month: number) => {
    const along = edge.side + (month / last) * (wide - 2 * edge.side);
    return dir === "rtl" ? wide - along : along;
  };
  const y = (value: number) => tall - edge.foot - (value / highest) * (tall - edge.foot - edge.top);
  const dots: readonly Dot[] = actual.map((value, month) => ({ x: x(month), y: y(value), value }));
  const line = dots.map((dot) => `${dot.x},${dot.y}`).join(" ");
  const floor = y(0);
  return {
    dots,
    line,
    area: `${x(0)},${floor} ${line} ${x(actual.length - 1)},${floor}`,
    aim: { x: x(last), y: y(target), value: target },
    rules: [10, 20, 30].map((value) => ({
      value,
      y: y(value),
      from: edge.side,
      to: wide - edge.side,
    })),
    months: months.map((name, month) => ({ name, x: x(month), y: tall - 8 })),
  };
}
