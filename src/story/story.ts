/**
 * The story's shared state. The page writes `target` as it scrolls; the 3D scene reads `t` every frame.
 * Nothing here goes through React state, so scrolling never re-renders the page.
 */

/** One goal; the six pieces of work it becomes; those pieces moving across a board. */
export const CHAPTERS = 3;
export const PIECES = 6;

export const story = {
  /** Where the scroll is: chapter index plus the fraction of it scrolled past. 0..CHAPTERS. */
  target: 0,
  /** `target`, smoothed. */
  t: 0,
  /** Pointer position, -1..1, for a slight parallax. */
  px: 0,
  py: 0,
  reduced: false,
  rtl: false,
  narrow: false,
  /** Asks the renderer for one frame; set by the scene while it renders on demand. */
  invalidate: null as null | (() => void),
};

export const clamp01 = (x: number): number => (x < 0 ? 0 : x > 1 ? 1 : x);
/** An unhurried ease: it leaves gently, carries its speed, and settles slowly. */
export const glide = (x: number): number => 1 - Math.pow(1 - x * x * (3 - 2 * x), 1.7);
export const lerp = (a: number, b: number, k: number): number => a + (b - a) * k;
/** 0 before `from`, 1 after `to`, eased between. */
export const span = (t: number, from: number, to: number): number => glide(clamp01((t - from) / (to - from)));

/** The chapter whose words are on screen. */
export const chapterAt = (t: number): number => Math.min(CHAPTERS - 1, Math.max(0, Math.floor(t + 0.06)));
/** The moment that stands for a chapter when motion is reduced. */
export const settled = (chapter: number): number => [0.7, 1.75, 3][chapter] ?? CHAPTERS;

export interface Place {
  x: number;
  y: number;
  z: number;
  /** How far the piece has come out from behind the goal, 0..1. */
  out: number;
  /** 0 to do, 1 in progress, 2 done. */
  state: number;
}

/** The board's lanes, across; the slots in a lane, down. */
export const LANE = 2.16;
const slot = (row: number): number => 0.62 - row * 0.68;
const COLUMN = 2.16;

/** Later than the story lasts. */
const NEVER = 99;
/** When piece `n` starts and is done, in story time. The fifth is still being worked on at the end, the sixth waits. */
const starts = (n: number): number => (n < 5 ? 2.28 + n * 0.08 : NEVER);
const finishes = (n: number): number => (n < 4 ? 2.46 + n * 0.1 : NEVER);

const begunAt = (n: number, t: number): number => span(t, starts(n), starts(n) + 0.16);
const endedAt = (n: number, t: number): number => span(t, finishes(n), finishes(n) + 0.16);

/** Where piece `n` is at story time `t`. Writes into `out`. */
export function placeOf(n: number, t: number, out: Place): Place {
  const born = span(t, 0.92 + n * 0.05, 1.4 + n * 0.05);
  const across = ((n % 3) - 1) * COLUMN;
  const down = n < 3 ? -0.1 : -1.5;
  const onBoard = span(t, 1.86 + n * 0.03, 2.2 + n * 0.03);
  const begun = begunAt(n, t);
  const ended = endedAt(n, t);
  // As the pieces ahead leave a lane, the ones behind move up.
  let waiting = n;
  let ahead = 0;
  for (let m = 0; m < n; m++) {
    waiting -= begunAt(m, t);
    ahead += begunAt(m, t) - endedAt(m, t);
  }
  const lane = -LANE + (begun + ended) * LANE;
  const row = lerp(lerp(slot(waiting), slot(ahead), begun), slot(n), ended);
  out.x = lerp(lerp(0, across, born), lane, onBoard);
  out.y = lerp(lerp(1.9, down, born), row, onBoard);
  const carried = Math.sin(begun * Math.PI) + Math.sin(ended * Math.PI) + Math.sin(onBoard * Math.PI) * 0.6;
  out.z = lerp(-0.35, 0, born) + carried * 0.45;
  out.out = born;
  out.state = begun + ended;
  return out;
}

const seen: Place = { x: 0, y: 0, z: 0, out: 0, state: 0 };
/** How many pieces are done at story time `t`, counting a piece on its way as a part. */
export const doneAt = (t: number): number => {
  let total = 0;
  for (let n = 0; n < PIECES; n++) total += Math.max(0, placeOf(n, t, seen).state - 1);
  return total;
};
