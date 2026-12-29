/**
 * The story's shared state. The page writes `target` as it scrolls; the 3D scene reads `t` every frame.
 * Nothing here goes through React state, so scrolling never re-renders the page.
 */

/** The story's length. One unit is about a screen of scrolling. */
export const LENGTH = 11;
export const PIECES = 6;
export const MEASURES = 9;

/**
 * When each step's words appear, which module it belongs to (8 is the result), and the moment that stands for it
 * when motion is reduced. The words themselves are `journey.steps` in the content files.
 */
export const STEPS: readonly { readonly at: number; readonly module: number; readonly rest: number }[] = [
  { at: 0, module: 0, rest: 0.5 },
  { at: 0.95, module: 0, rest: 1.7 },
  { at: 1.95, module: 1, rest: 2.36 },
  { at: 2.42, module: 1, rest: 2.8 },
  { at: 2.98, module: 2, rest: 3.6 },
  { at: 3.92, module: 2, rest: 4.79 },
  { at: 4.98, module: 3, rest: 5.195 },
  { at: 5.4, module: 3, rest: 5.58 },
  { at: 5.98, module: 4, rest: 6.2 },
  { at: 6.42, module: 4, rest: 6.9 },
  { at: 7, module: 5, rest: 7.4 },
  { at: 7.48, module: 5, rest: 7.86 },
  { at: 7.98, module: 6, rest: 8.36 },
  { at: 8.44, module: 6, rest: 8.86 },
  { at: 8.96, module: 7, rest: 9.42 },
  { at: 9.5, module: 7, rest: 9.86 },
  { at: 9.98, module: 8, rest: LENGTH },
];

export const story = {
  /** Where the scroll is, 0..LENGTH. */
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
  invalidate: null as null | ((frames?: number) => void),
};

export const clamp01 = (x: number): number => (x < 0 ? 0 : x > 1 ? 1 : x);
/** An unhurried ease: it leaves gently, carries its speed, and settles slowly. */
export const glide = (x: number): number => 1 - Math.pow(1 - x * x * (3 - 2 * x), 1.7);
export const lerp = (a: number, b: number, k: number): number => a + (b - a) * k;
/** 0 before `from`, 1 after `to`, eased between. */
export const span = (t: number, from: number, to: number): number => glide(clamp01((t - from) / (to - from)));
/** The same, without easing. */
export const ramp = (t: number, from: number, to: number): number => clamp01((t - from) / (to - from));
/** 1 while the story is between two moments, easing in and out around them. */
export const during = (t: number, from: number, to: number, ease = 0.16): number => span(t, from, from + ease) * (1 - span(t, to, to + ease));

/** The step whose words are on screen. */
export const stepAt = (t: number): number => {
  let step = 0;
  while (step < STEPS.length - 1 && t >= STEPS[step + 1]!.at) step++;
  return step;
};

export interface Place {
  x: number;
  y: number;
  z: number;
  /** How far the piece has come out from behind the goal, 0..1. */
  out: number;
  /** 0 to do, 1 in progress, 2 done. */
  state: number;
  size: number;
  /** Turns over its long side, in half turns. */
  flip: number;
}

/* ---- Ideas: eight rows, first as they arrived, then by score. ---- */
export const SCORES = [92, 88, 81, 74, 66, 58, 31, 24];
export const ARRIVED = [5, 2, 7, 0, 6, 3, 1, 4];
export const ideaRow = (n: number, t: number): number => lerp(ARRIVED[n]!, n, span(t, 2.42 + n * 0.012, 2.62 + n * 0.012));
/** While the ideas change places each keeps its own depth, so two that pass never mix. */
export const ideaLift = (n: number, t: number): number => Math.sin(span(t, 2.42 + n * 0.012, 2.62 + n * 0.012) * Math.PI) * n * 0.16;
export const rowY = (row: number): number => 1.05 - row * 0.62;
export const IDEA_X = -2.1;

/* ---- The board: lanes across, slots down. ---- */
export const LANE = 2.16;
const slot = (row: number): number => 0.62 - row * 0.68;
const begunAt = (n: number, t: number): number => {
  const from = [4.18, 4.25, 4.32, 4.39, 4.5, 4.8][n]!;
  return span(t, from, from + 0.12);
};
const endedAt = (n: number, t: number): number => {
  const from = [4.36, 4.45, 4.54, 4.63, 4.83, 4.89][n]!;
  return span(t, from, from + 0.1);
};

/* ---- The release: one bundle that travels past three sign-offs. ---- */
export const GATE_AT = [6.44, 6.56, 6.68];
export const deckX = (t: number): number => -2.3 + 4.3 * span(t, 6.3, 6.84);

const spot = { x: 0, y: 0, z: 0, size: 1 };
const mix = (out: Place, k: number, x: number, y: number, z = 0, size = 1): void => {
  spot.x = lerp(out.x, x, k);
  spot.y = lerp(out.y, y, k);
  spot.z = lerp(out.z, z, k);
  out.x = spot.x;
  out.y = spot.y;
  // On its way a piece lifts towards the viewer, so it never slides through another.
  out.z = spot.z + Math.sin(k * Math.PI) * 0.4;
  out.size = lerp(out.size, size, k);
};
/** The piece that fails its test, and later slows down in production. */
export const WEAK = 2;

/** Where piece `n` is at story time `t`: the same six pieces from idea to live service. Writes into `out`. */
export function placeOf(n: number, t: number, out: Place): Place {
  const across = ((n % 3) - 1) * LANE;
  const born = span(t, 2.02 + ARRIVED[n]! * 0.02, 2.2 + ARRIVED[n]! * 0.02);
  out.x = 0;
  out.y = 1.9;
  out.z = -0.35;
  out.size = 0.55;
  mix(out, born, IDEA_X, rowY(ideaRow(n, t)), ideaLift(n, t));
  mix(out, span(t, 2.94 + n * 0.02, 3.18 + n * 0.02), across, n < 3 ? -0.1 : -1.5);

  const begun = begunAt(n, t);
  const ended = endedAt(n, t);
  let waiting = n;
  let ahead = 0;
  for (let m = 0; m < n; m++) {
    waiting -= begunAt(m, t);
    ahead += begunAt(m, t) - endedAt(m, t);
  }
  const row = lerp(lerp(slot(waiting), slot(ahead), begun), slot(n), ended);
  const carried = (Math.sin(begun * Math.PI) + Math.sin(ended * Math.PI)) * 0.45;
  mix(out, span(t, 3.88 + n * 0.02, 4.1 + n * 0.02), (begun + ended - 1) * LANE, row, carried);

  mix(out, span(t, 4.98 + n * 0.012, 5.12 + n * 0.012), across, n < 3 ? 0.45 : -0.55);
  mix(out, span(t, 6 + n * 0.012, 6.18 + n * 0.012), deckX(t) + n * 0.05, -1.75 + n * 0.09, -0.3 + n * 0.12);
  if (n === WEAK) mix(out, span(t, 7.12, 7.3), 0, -1.95, 0.1, 1.2);
  else mix(out, span(t, 6.94, 7.1), 0, 1.9, -0.35, 0.55);
  const home = n === WEAK ? span(t, 7.9, 8.06) : span(t, 6.94, 7.1);
  if (n === WEAK) mix(out, home, 0, 1.9, -0.35, 0.55);

  out.out = born * (1 - home);
  out.state = begun + ended;
  out.flip = span(t, 5.2 + n * 0.03, 5.34 + n * 0.03) + (n === WEAK ? span(t, 5.62, 5.78) : 0);
  return out;
}

const seen: Place = { x: 0, y: 0, z: 0, out: 0, state: 0, size: 1, flip: 0 };
/** How many pieces are done at story time `t`, counting a piece on its way as a part. */
export const doneAt = (t: number): number => {
  let total = 0;
  for (let n = 0; n < PIECES; n++) total += Math.max(0, placeOf(n, t, seen).state - 1);
  return total;
};

/* ---- Tasks: twenty small jobs, nine of them on one person, then five each. ---- */
export const JOBS = 20;
const HELD = [9, 3, 6, 2];
/** For each job: the person and the height it starts at, then where it ends. */
export const jobs = (() => {
  const list: { from: number; row: number; to: number; toRow: number }[] = [];
  HELD.forEach((count, from) => {
    for (let row = 0; row < count; row++) list.push({ from, row, to: from, toRow: row });
  });
  const free = HELD.map((count) => count);
  for (const job of list) {
    if (job.row < 5) continue;
    const to = free.findIndex((count) => count < 5);
    job.to = to;
    job.toRow = free[to]!;
    free[to]!++;
  }
  return list;
})();
/** How far job `i` has moved to its new owner. The highest leave first. */
export const jobMoved = (i: number, t: number): number => {
  const job = jobs[i]!;
  if (job.to === job.from) return 0;
  const from = 8.42 + (9 - job.row) * 0.05;
  return span(t, from, from + 0.16);
};

/** The goal's measure over eight months, once the work is live. */
export const DAYS = [30, 29, 26, 21, 17, 14, 12, 10];
export const monthAt = (i: number, t: number): number => span(t, 10.06 + i * 0.07, 10.22 + i * 0.07);
