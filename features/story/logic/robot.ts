import { lerp } from "./easing";

/** How the robot holds itself: where it looks, how high each arm is, and how happy it is. All from 0 to 1, a look from -1. */
export interface Mood {
  readonly lookX: number;
  readonly lookY: number;
  readonly left: number;
  readonly right: number;
  readonly glad: number;
}

interface Doing {
  readonly work: number;
  readonly glad: number;
}

/** The robot's mood: at work it reads from side to side and its hands are busy, and when it is glad it waves. */
export function moodAt({ work, glad }: Doing, seconds: number): Mood {
  const busy = (late: number) => 0.42 + Math.sin(seconds * 7 + late) * 0.1;
  const wave = 0.68 + Math.sin(seconds * 4.4) * 0.07;
  return {
    lookX: Math.sin(seconds * 2.1) * 0.55 * work,
    lookY: -0.55 * work + 0.12 * glad,
    left: lerp(0.1, busy(0), work),
    right: lerp(lerp(0.1, busy(1.7), work), wave, glad),
    glad,
  };
}

/** How open the robot's eyes are: it blinks every few seconds. */
export function openAt(seconds: number): number {
  return (seconds + 1) % 3.6 < 0.13 ? 0.1 : 1;
}

const round = 9;
const writing = { from: 1.6, to: 6 } as const;

/** What the robot of the AI section does again and again: it reads, writes, and is glad. It stands glad without a clock. */
export function writingAt(seconds: number): Doing {
  if (seconds === 0) return { work: 0, glad: 1 };
  const now = seconds % round;
  const near = (at: number) => 1 / (1 + Math.exp((at - now) * 9));
  const glad = near(writing.to) * (1 - near(round - 0.5));
  return { work: near(0.5) * (1 - near(writing.to)), glad };
}

/** How far sheet `n` has come on its way from the robot's hands into the card, from 0 to 1. */
export function sheetAt(n: number, seconds: number): number {
  const from = writing.from + n * 1.05;
  return Math.min(1, Math.max(0, ((seconds % round) - from) / 1.3));
}
