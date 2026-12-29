/**
 * The film's shared state. The page writes `target` as it scrolls; the 3D scene reads it every frame.
 * Nothing here goes through React state, so scrolling never re-renders the page.
 */
/** Hero, STRATA, its nine modules, then Project, Product, Release, Test, Incident, Tasks and Folio. */
export const BEATS = 10;

export const story = {
  /** Where the scroll is: beat index plus the fraction of that beat scrolled past. 0..BEATS. */
  target: 0,
  /** `target`, smoothed. The scene reads this one. */
  t: 0,
  /** 0..1 over the first seconds after the scene appears. */
  intro: 0,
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
export const smooth = (x: number): number => x * x * (3 - 2 * x);
export const lerp = (a: number, b: number, k: number): number => a + (b - a) * k;

/**
 * How far beat `i`'s own story has played, 0..1. It holds at 0 while the camera arrives, so the visitor first sees the
 * mess, then plays as they scroll on, and is done before the camera leaves.
 */
export const anim = (i: number, t: number = story.t): number => clamp01((t - (i + 0.04)) / 0.38);

/** A sub-window of an animation: 0 before `from`, 1 after `to`. */
export const part = (a: number, from: number, to: number): number =>
  clamp01((a - from) / (to - from));

/** The camera's move to the next beat, 0..1, given the fraction of the current beat scrolled past. */
export const travel = (fraction: number): number => smooth(clamp01((fraction - 0.46) / 0.5));

/** The settled point of a beat, used when motion is reduced: its animation finished, the camera at rest. */
export const settled = (i: number): number => i + 0.44;

type Vec = readonly [number, number, number];

/** Where each beat's objects stand in the world. Beats 1 and 2 share the strategy tree. */
export const STATION: readonly Vec[] = [
  [0, 0, 0],
  [18, 1.1, -5],
  [18, 1.1, -5],
  [36, 0, 2],
  [54, 0, -4],
  [72, 0, 3],
  [90, 0, -3],
  [108, 0, 2],
  [126, 0, -4],
  [144, 0, 2],
];

interface Pose {
  /** Camera position and look-at point, relative to the beat's station. */
  readonly at: Vec;
  readonly look: Vec;
  /** +1 puts the objects on the trailing side of the page, -1 on the leading side. */
  readonly side: number;
}

const POSES: readonly Pose[] = [
  { at: [-1.6, 0.9, 12.6], look: [0, 0.05, 0], side: 1 },
  { at: [0.6, 0.6, 14.6], look: [0, 0.1, 0], side: -1 },
  { at: [6.2, 7.4, 10.4], look: [0, -0.6, 0], side: -1 },
  { at: [-2.6, 8.2, 8.4], look: [0, -0.2, 0], side: 1 },
  { at: [2.4, 6.6, 10.2], look: [0, -0.1, 0], side: -1 },
  { at: [-2.8, 1.9, 12.4], look: [0.2, 0.2, 0], side: 1 },
  { at: [2.2, 3.4, 12], look: [0, 0.1, 0], side: -1 },
  { at: [-2.4, 3, 12], look: [0, 0.1, 0], side: 1 },
  { at: [2.6, 2.6, 12.2], look: [0, 0.1, 0], side: -1 },
  { at: [-3.4, 3.4, 6.9], look: [0, 0.2, 0], side: 1 },
  { at: [3.4, 9.5, 17], look: [0, 0, 0], side: 0 },
];

export interface Shot {
  px: number;
  py: number;
  pz: number;
  tx: number;
  ty: number;
  tz: number;
  side: number;
}

const world = (i: number): { p: Vec; l: Vec; side: number } => {
  const pose = POSES[Math.min(i, POSES.length - 1)]!;
  const s = STATION[Math.min(i, STATION.length - 1)]!;
  return {
    p: [s[0] + pose.at[0], s[1] + pose.at[1], s[2] + pose.at[2]],
    l: [s[0] + pose.look[0], s[1] + pose.look[1], s[2] + pose.look[2]],
    side: pose.side,
  };
};

/** The camera at film time `t`: at rest on a beat, then easing to the next. Writes into `out`. */
export function shotAt(t: number, out: Shot): Shot {
  const clamped = Math.min(Math.max(t, 0), BEATS);
  const i = Math.min(Math.floor(clamped), BEATS - 1);
  const k = travel(clamped - i);
  const a = world(i);
  const b = world(i + 1);
  out.px = lerp(a.p[0], b.p[0], k);
  out.py = lerp(a.p[1], b.p[1], k) + Math.sin(k * Math.PI) * 1.1;
  out.pz = lerp(a.p[2], b.p[2], k) + Math.sin(k * Math.PI) * 2.2;
  out.tx = lerp(a.l[0], b.l[0], k);
  out.ty = lerp(a.l[1], b.l[1], k);
  out.tz = lerp(a.l[2], b.l[2], k);
  out.side = lerp(a.side, b.side, k);
  return out;
}

/** Which of STRATA's nine modules is lit at film time `t` (beat 2), or -1. */
export function litModule(t: number): number {
  const a = anim(2, t);
  if (a <= 0.02 || t > 3.3) return -1;
  return Math.min(8, Math.floor(part(a, 0.02, 0.98) * 9));
}
