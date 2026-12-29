import { nth } from "@/shared/functions/list/list";

import { span } from "./easing";
import { weakPiece } from "./pieces";

/** What a piece's card says about it: nothing, or how its test or its incident stands. */
export type Verdict = "none" | "pass" | "fail" | "critical" | "fixed";

const passedFirst = [24, 18, 17, 15, 22, 21] as const;

/** The checks that failed the first time, all on one piece. */
export const failedFirst = 3;

/** All the checks run on the six pieces. */
export const checkCount = passedFirst.reduce<number>((sum, passed) => sum + passed, failedFirst);

function fixedAt(t: number): number {
  return span(t, 5.64, 5.8);
}

/** How many checks have passed. */
export function passedAt(t: number): number {
  const first = passedFirst.reduce<number>(
    (sum, _, n) => sum + nth(passedFirst, n) * span(t, 5.2 + n * 0.03, 5.36 + n * 0.03),
    0,
  );
  return first + failedFirst * fixedAt(t);
}

/** How many checks stand as failed. */
export function failingAt(t: number): number {
  return failedFirst * span(t, 5.28, 5.4) * (1 - fixedAt(t));
}

function verdictInProduction(t: number): Verdict {
  return t > 7.66 ? "fixed" : "critical";
}

function verdictInTest(n: number, flip: number): Verdict {
  if (flip < 0.5) return "none";
  return n === weakPiece && flip < 1.5 ? "fail" : "pass";
}

/** What the card of piece `n` says, once it has turned over `flip` half turns. */
export function verdictOf(n: number, t: number, flip: number): Verdict {
  if (t <= 5.9) return verdictInTest(n, flip);
  return n === weakPiece && t > 7.1 ? verdictInProduction(t) : "none";
}
