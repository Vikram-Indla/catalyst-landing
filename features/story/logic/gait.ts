import { clamp01 } from "./easing";

/** Where a walk through the story is, where it wants to be, both in steps, and how fast it goes, in steps a second. */
export interface Walk {
  readonly place: number;
  readonly goal: number;
  readonly speed: number;
}

const onTheWay = 0.5;
const atAPicture = 0.19;
const pull = 7;

function near(k: number, from: number, to: number): number {
  const edge = 0.12;
  return Math.min(clamp01((k - from) / edge), clamp01((to - k) / edge));
}

/** The fastest the story may go at a place: unhurried between two pictures, and slower while a whole one is shown. */
export function paceAt(place: number): number {
  const k = place - Math.floor(place);
  return onTheWay + (atAPicture - onTheWay) * near(k, 0.46, 0.9);
}

function stride({ place, goal, speed }: Walk, time: number): Walk {
  const pace = paceAt(place);
  const wanted = Math.max(-pace, Math.min(pace, (goal - place) * pull));
  const next = speed + (wanted - speed) * (1 - Math.exp(-time * 10));
  const moved = place + next * time;
  const isThere = Math.abs(goal - moved) < 0.001 && Math.abs(next) < 0.02;
  return isThere ? { place: goal, goal, speed: 0 } : { place: moved, goal, speed: next };
}

/**
 * The walk some seconds later: it picks up speed gently, keeps the pace however far the goal is, and settles on it. It
 * is as quick on a slow computer, which draws seldom, as on a fast one; the cap is for a tab that was away.
 */
export function walkOn(walk: Walk, seconds: number): Walk {
  const time = Math.min(seconds, 0.25);
  const strides = Math.max(1, Math.ceil(time * 60));
  let now = walk;
  for (let n = 0; n < strides; n += 1) now = stride(now, time / strides);
  return now;
}

/** A goal moved by what the visitor asks for, never more than `reach` ahead, so the story stops when they do. */
export function askFor({ place, goal, speed }: Walk, steps: number, reach: number): Walk {
  const from = (goal - place) * steps < 0 ? place : goal;
  const ahead = Math.max(place - reach, Math.min(place + reach, from + steps));
  return { place, goal: ahead, speed };
}
