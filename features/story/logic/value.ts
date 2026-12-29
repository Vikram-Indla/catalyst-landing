import { nth } from "@/shared/functions/list/list";

import { lerp, span } from "./easing";
import type { Health } from "./strategy";

/** One million on a pile: whose it is, how high it lies, and the million it repeats, if it does. */
export interface Million {
  readonly benefit: number;
  readonly level: number;
  readonly order: number;
  readonly twin?: number | undefined;
  readonly isNew?: boolean | undefined;
}

/** What each benefit has promised, in millions. */
export const targets = [5, 4, 3] as const;

/** Every million that was claimed, then the two that arrive later. `twin` is the level it repeats on the first pile. */
export const millions: readonly Million[] = [
  { benefit: 0, level: 0, order: 0 },
  { benefit: 1, level: 0, order: 1 },
  { benefit: 2, level: 0, order: 2 },
  { benefit: 0, level: 1, order: 3 },
  { benefit: 1, level: 1, order: 4 },
  { benefit: 2, level: 1, order: 5 },
  { benefit: 0, level: 2, order: 6 },
  { benefit: 1, level: 2, order: 7, twin: 1 },
  { benefit: 2, level: 2, order: 8, twin: 4 },
  { benefit: 0, level: 3, order: 9 },
  { benefit: 1, level: 3, order: 10, twin: 3 },
  { benefit: 0, level: 4, order: 11 },
  { benefit: 1, level: 2, order: 12, isNew: true },
  { benefit: 2, level: 2, order: 13, isNew: true },
];

/** How far a million has landed on its pile. */
export function arrivedAt({ order, isNew = false }: Million, t: number): number {
  const start = isNew ? 6.12 + (order - 12) * 0.08 : 4.66 + order * 0.022;
  return span(t, start, start + 0.2);
}

/** How untidy the piles are, 1 as claimed to 0 as checked. */
export function untidyAt(t: number): number {
  return 1 - span(t, 5.26, 5.44);
}

/** Whether the money that was counted twice is marked. */
export function isMarkedAt(t: number): boolean {
  return t > 5.36;
}

/** Whether the total has been checked, with every million counted once. */
export function isCheckedAt(t: number): boolean {
  return t > 5.6;
}

/** How far a repeated million has gone back into the one it repeats. */
export function mergedAt({ order, twin }: Million, t: number): number {
  return twin === undefined ? 0 : span(t, 5.5 + (order - 7) * 0.03, 5.72 + (order - 7) * 0.03);
}

/** The millions of one benefit, or of all of them, that count. */
export function countedAt(t: number, benefit?: number): number {
  return millions
    .filter((million) => benefit === undefined || million.benefit === benefit)
    .reduce((sum, million) => sum + arrivedAt(million, t) * (1 - mergedAt(million, t)), 0);
}

/** How a benefit stands against its target. */
export function reachOf(benefit: number, t: number): Health {
  const share = countedAt(t, benefit) / nth(targets, benefit);
  if (share > 0.99) return "good";
  return share > 0.6 ? "risk" : "off";
}

const pitch = 0.47;

/** The middle of a million on its pile. The first pile is on the side where the page starts to read. */
export function millionSpot({ benefit, level }: Pick<Million, "benefit" | "level">) {
  return { x: (benefit - 1) * 2.15, y: -2.1 + level * pitch };
}

/** Where a million is now, with the piles leaning while nobody has checked them. */
export function millionAt(million: Million, t: number) {
  const home = millionSpot(million);
  const twin = millionSpot({ benefit: 0, level: million.twin ?? 0 });
  const merged = mergedAt(million, t);
  const lean = untidyAt(t) * Math.sin(million.order * 2.3) * (0.08 + million.level * 0.045);
  return {
    x: lerp(home.x, twin.x, merged) + lean,
    y: lerp(home.y, twin.y, merged) + (1 - arrivedAt(million, t)) * 0.9,
    turn: untidyAt(t) * Math.sin(million.order * 1.7) * 0.35,
  };
}
