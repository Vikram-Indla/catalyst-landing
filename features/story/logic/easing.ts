/** Keeps a number between 0 and 1. */
export function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

/** An unhurried ease: it leaves gently, carries its speed, and settles slowly. */
export function glide(value: number): number {
  return 1 - (1 - value * value * (3 - 2 * value)) ** 1.7;
}

/** The value a share `k` of the way from `a` to `b`. */
export function lerp(a: number, b: number, k: number): number {
  return a + (b - a) * k;
}

/** 0 before `from`, 1 after `to`, at an even pace between. */
export function ramp(t: number, from: number, to: number): number {
  return clamp01((t - from) / (to - from));
}

/** 0 before `from`, 1 after `to`, eased between. */
export function span(t: number, from: number, to: number): number {
  return glide(ramp(t, from, to));
}

/** 1 while the story is between two moments, easing in and out around them. */
export function during(t: number, from: number, to: number): number {
  const edge = 0.16;
  return span(t, from, from + edge) * (1 - span(t, to, to + edge));
}

/** 0 at both ends of a move and 1 in its middle: for the lift of something carried. */
export function arc(k: number): number {
  return Math.sin(k * Math.PI);
}
