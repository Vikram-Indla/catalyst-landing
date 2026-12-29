import { nth, range } from "@/shared/functions/list/list";

import { arc, lerp, span } from "./easing";
import { arrivedAt, ideaLift, ideaRow, ideaX, rowY } from "./ideas";
import { deckX } from "./release";
import { pieceCount } from "./steps";

/**
 * Where a piece of work is. `out` is how far it has come out from behind the goal, `state` is 0 to do, 1 in progress and
 * 2 done, and `flip` counts half turns over its long side.
 */
export interface Place {
  x: number;
  y: number;
  z: number;
  out: number;
  state: number;
  size: number;
  flip: number;
}

interface Spot {
  readonly x: number;
  readonly y: number;
  readonly z?: number;
  readonly size?: number;
}

/** The distance between two lanes of the board. */
export const lane = 2.16;

/** The piece that fails its test, and later slows down in production. */
export const weakPiece = 2;

const behindTheGoal = { x: 0, y: 1.9, z: -0.35, size: 0.55 } as const;
const begins = [4.18, 4.25, 4.32, 4.39, 4.5, 4.8] as const;
const ends = [4.36, 4.45, 4.54, 4.63, 4.83, 4.89] as const;

/** A new place, behind the goal. */
export function newPlace(): Place {
  return { ...behindTheGoal, out: 0, state: 0, flip: 0 };
}

function begunAt(n: number, t: number): number {
  return span(t, nth(begins, n), nth(begins, n) + 0.12);
}

function endedAt(n: number, t: number): number {
  return span(t, nth(ends, n), nth(ends, n) + 0.1);
}

function slot(row: number): number {
  return 0.62 - row * 0.68;
}

function moveTo(place: Place, k: number, { x, y, z = 0, size = 1 }: Spot): void {
  place.x = lerp(place.x, x, k);
  place.y = lerp(place.y, y, k);
  place.z = lerp(place.z, z, k) + arc(k) * 0.4;
  place.size = lerp(place.size, size, k);
}

function boardSpot(n: number, t: number): Spot {
  const begun = begunAt(n, t);
  const ended = endedAt(n, t);
  let waiting = n;
  let ahead = 0;
  for (const m of range(n)) {
    waiting -= begunAt(m, t);
    ahead += begunAt(m, t) - endedAt(m, t);
  }
  return {
    x: (begun + ended - 1) * lane,
    y: lerp(lerp(slot(waiting), slot(ahead), begun), slot(n), ended),
    z: (arc(begun) + arc(ended)) * 0.45,
  };
}

function homeAt(n: number, t: number): number {
  return n === weakPiece ? span(t, 7.9, 8.06) : span(t, 6.94, 7.1);
}

function flipsAt(n: number, t: number): number {
  const again = n === weakPiece ? span(t, 5.62, 5.78) : 0;
  return span(t, 5.2 + n * 0.03, 5.34 + n * 0.03) + again;
}

/** Writes where piece `n` is at story time `t` into `place`: the same six pieces from idea to live service. */
export function placeOf(n: number, t: number, place: Place): Place {
  const across = ((n % 3) - 1) * lane;
  const isUpper = n < 3;
  const born = span(t, 2.02 + arrivedAt(n) * 0.02, 2.2 + arrivedAt(n) * 0.02);
  Object.assign(place, behindTheGoal);
  moveTo(place, born, { x: ideaX, y: rowY(ideaRow(n, t)), z: ideaLift(n, t) });
  moveTo(place, span(t, 2.94 + n * 0.02, 3.18 + n * 0.02), { x: across, y: isUpper ? -0.1 : -1.5 });
  moveTo(place, span(t, 3.88 + n * 0.02, 4.1 + n * 0.02), boardSpot(n, t));
  moveTo(place, span(t, 4.98 + n * 0.012, 5.12 + n * 0.012), {
    x: across,
    y: isUpper ? 0.45 : -0.55,
  });
  moveTo(place, span(t, 6 + n * 0.012, 6.18 + n * 0.012), {
    x: deckX(t) + n * 0.05,
    y: -1.75 + n * 0.09,
    z: -0.3 + n * 0.12,
  });
  if (n === weakPiece) moveTo(place, span(t, 7.12, 7.3), { x: 0, y: -1.95, z: 0.1, size: 1.2 });
  moveTo(place, homeAt(n, t), behindTheGoal);
  place.out = born * (1 - homeAt(n, t));
  place.state = begunAt(n, t) + endedAt(n, t);
  place.flip = flipsAt(n, t);
  return place;
}

/** How many pieces are done, counting one on its way as a part. */
export function doneAt(t: number): number {
  return range(pieceCount).reduce((sum, n) => sum + endedAt(n, t), 0);
}
