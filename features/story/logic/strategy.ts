import { nth } from "@/shared/functions/list/list";

import { clamp01, lerp, span } from "./easing";

/** How something on the map stands. */
export type Health = "off" | "risk" | "good";

/** What a card of the map is. */
export type Kind = "theme" | "okr" | "keyResult";

/** One card of the strategy map: how it stands, its recent trend, its place, and where it lies in the mess. */
export interface MapCard {
  readonly kind: Kind;
  readonly health: Health;
  readonly trend: readonly number[];
  readonly x: number;
  readonly row: number;
  readonly mess: {
    readonly x: number;
    readonly y: number;
    readonly z: number;
    readonly tilt: number;
  };
}

/** Every way a card can stand, worst first. */
export const healths = ["off", "risk", "good"] as const;

const column = 2.2;

/** Two themes, their three OKRs and the key result of each, in the order of `cards` in the messages. */
export const cards: readonly MapCard[] = [
  {
    kind: "theme",
    health: "risk",
    trend: [6, 7, 5, 6, 4, 5],
    x: -column / 2,
    row: 0,
    mess: { x: -1.75, y: 1.9, z: 0.1, tilt: 0.24 },
  },
  {
    kind: "theme",
    health: "good",
    trend: [2, 3, 5, 5, 7, 8],
    x: column,
    row: 0,
    mess: { x: 1.95, y: 1.75, z: 0.3, tilt: -0.3 },
  },
  {
    kind: "okr",
    health: "off",
    trend: [8, 7, 7, 5, 4, 2],
    x: -column,
    row: 1,
    mess: { x: 0.45, y: 0.4, z: 0.75, tilt: -0.16 },
  },
  {
    kind: "okr",
    health: "risk",
    trend: [4, 6, 5, 5, 4, 4],
    x: 0,
    row: 1,
    mess: { x: -1.95, y: 0.35, z: 0.45, tilt: -0.32 },
  },
  {
    kind: "okr",
    health: "good",
    trend: [3, 3, 5, 6, 6, 8],
    x: column,
    row: 1,
    mess: { x: 2.2, y: -0.45, z: 0.2, tilt: 0.34 },
  },
  {
    kind: "keyResult",
    health: "off",
    trend: [2, 3, 3, 5, 6, 8],
    x: -column,
    row: 2,
    mess: { x: -2, y: -1.2, z: 0.25, tilt: 0.14 },
  },
  {
    kind: "keyResult",
    health: "risk",
    trend: [7, 6, 6, 5, 6, 5],
    x: 0,
    row: 2,
    mess: { x: 1.15, y: -1.75, z: 0.5, tilt: -0.12 },
  },
  {
    kind: "keyResult",
    health: "good",
    trend: [2, 3, 4, 6, 7, 8],
    x: column,
    row: 2,
    mess: { x: -0.65, y: -2.45, z: 0.15, tilt: 0.3 },
  },
];

/** The two ends of every line of the map, from a theme to its OKRs and from an OKR to its key result. */
export const links = [
  [0, 2],
  [0, 3],
  [1, 4],
  [2, 5],
  [3, 6],
  [4, 7],
] as const;

/** The card that becomes the goal of the story. */
export const goalCard = 2;

const troubled: readonly number[] = [0, goalCard, 5];

/** Whether a card belongs to the line of the map that is in trouble. */
export function isTroubled(n: number): boolean {
  return troubled.includes(n);
}

/** How far card `n` has found its place, 0 in the mess to 1 on the map. */
export function placedAt(n: number, t: number): number {
  return span(t, 0.88 + n * 0.045, 1.16 + n * 0.045);
}

/** How much of line `n` is drawn. */
export function linkedAt(n: number, t: number): number {
  return span(t, 1.18 + n * 0.03, 1.34 + n * 0.03) * (1 - span(t, 1.88, 1.96));
}

/** How far the rest of the map has stepped back from the line that is in trouble. */
export function singledOutAt(t: number): number {
  return span(t, 1.58, 1.76);
}

/** How many cards in their places stand in one way. */
export function countOf(health: Health, t: number): number {
  return cards.reduce((sum, card, n) => sum + (card.health === health ? placedAt(n, t) : 0), 0);
}

/** A point of the scene and how large what stands there is. */
export interface Spot {
  readonly x: number;
  readonly y: number;
  readonly size: number;
}

/** The place of card `n` on the map. */
export function cardSpot(n: number): Spot {
  const { x, row } = nth(cards, n);
  return { x, y: 1.24 - row * 1.62, size: 1 };
}

/** A point `k` along line `n`, which leaves one card's foot and meets the next one's head. */
export function linkPoint(n: number, k: number): Spot {
  const [from, to] = nth(links, n);
  const [above, below] = [cardSpot(from), cardSpot(to)];
  const bend = clamp01((k - 0.2) / 0.6);
  return {
    x: lerp(above.x, below.x, bend * bend * (3 - 2 * bend)),
    y: lerp(above.y - 0.56, below.y + 0.56, k),
    size: 1,
  };
}

/** How large the goal is beside a map card, which it turns into. */
export const goalShare = 0.42;

/** Where the goal is. It is one card of the map, turns into the blue card, then holds the top of the scene. */
export function goalAt(t: number): Spot {
  const up = span(t, 1.98, 2.26);
  const from = cardSpot(goalCard);
  return {
    x: lerp(from.x, 0, up),
    y: lerp(from.y, 2.4, up),
    size: lerp(goalShare * from.size, 0.88, up),
  };
}

/** The half turn from white card to blue goal, 0 to 1. */
export function turnedAt(t: number): number {
  return span(t, 1.92, 2.14);
}
