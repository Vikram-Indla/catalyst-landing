import { lerp, span } from "./easing";

/** How a measure stands. */
export type Health = "off" | "late" | "risk" | "good";

/** One measure: how it stands, its recent trend, and where it lies in the mess. */
export interface Measure {
  readonly health: Health;
  readonly trend: readonly number[];
  readonly mess: {
    readonly x: number;
    readonly y: number;
    readonly z: number;
    readonly tilt: number;
  };
}

/** Every way a measure can stand, worst first. */
export const healths = ["off", "late", "risk", "good"] as const;

/** One measure from each of STRATA's nine areas, in the order of the product's menu. */
export const measures: readonly Measure[] = [
  { health: "off", trend: [2, 3, 3, 5, 6, 8], mess: { x: 0.5, y: 0.35, z: 0.75, tilt: -0.16 } },
  { health: "good", trend: [2, 3, 5, 5, 7, 8], mess: { x: -1.75, y: 1.9, z: 0.1, tilt: 0.24 } },
  { health: "off", trend: [8, 7, 7, 5, 4, 2], mess: { x: 1.95, y: 1.75, z: 0.3, tilt: -0.3 } },
  { health: "risk", trend: [6, 7, 5, 6, 4, 5], mess: { x: -1.2, y: 0.75, z: 0.45, tilt: -0.32 } },
  { health: "late", trend: [1, 2, 4, 4, 6, 8], mess: { x: 2.15, y: -0.45, z: 0.2, tilt: 0.34 } },
  { health: "late", trend: [3, 3, 5, 6, 6, 8], mess: { x: -2.1, y: -0.75, z: 0.25, tilt: 0.14 } },
  { health: "good", trend: [5, 6, 7, 7, 8, 8], mess: { x: 0.95, y: -1.55, z: 0.5, tilt: -0.12 } },
  { health: "risk", trend: [4, 6, 5, 5, 4, 4], mess: { x: -0.75, y: -2.15, z: 0.15, tilt: 0.3 } },
  { health: "good", trend: [7, 6, 5, 3, 3, 2], mess: { x: -0.2, y: 2.65, z: 0.35, tilt: 0.1 } },
];

/** How far measure `n` has found its place, 0 in the mess to 1 in order. */
export function placedAt(n: number, t: number): number {
  return span(t, 0.78 + n * 0.045, 1.08 + n * 0.045);
}

/** How many measures in their places stand in one way. */
export function countOf(health: Health, t: number): number {
  return measures.reduce((sum, item, n) => sum + (item.health === health ? placedAt(n, t) : 0), 0);
}

/** A point of the scene and how large what stands there is. */
export interface Spot {
  readonly x: number;
  readonly y: number;
  readonly size: number;
}

/** The place of measure `n` once STRATA has put it in order: three across, or two on a narrow screen. */
export function measureSpot(n: number, isNarrow: boolean): Spot {
  if (!isNarrow) return { x: ((n % 3) - 1) * 2.2, y: 1.15 - Math.floor(n / 3) * 1.45, size: 1 };
  const isAlone = n === measures.length - 1;
  return { x: isAlone ? 0 : (n % 2) * 2.5 - 1.25, y: 2.3 - Math.floor(n / 2) * 1.42, size: 1.04 };
}

/** How large the goal is beside a measure's card, which it turns into. */
export const goalShare = 0.42;

/** Where the goal is. It is one of the nine measures, turns into the blue card, then holds the top of the scene. */
export function goalAt(t: number, isNarrow: boolean): Spot {
  const up = span(t, 1.8, 2.06);
  const from = measureSpot(0, isNarrow);
  return {
    x: lerp(from.x, 0, up),
    y: lerp(from.y, 2.4, up),
    size: lerp(goalShare * from.size, 0.88, up),
  };
}

/** The half turn from white measure to blue goal, 0 to 1. */
export function turnedAt(t: number): number {
  return span(t, 1.76, 1.98);
}
