import { lerp, span } from "./easing";

const move = 0.42;

/** A value that goes through several others in turn: each move is the moment it starts at and the value it leads to. */
export function along(
  t: number,
  first: number,
  ...moves: readonly (readonly [at: number, value: number])[]
): number {
  return moves.reduce((value, [at, next]) => lerp(value, next, span(t, at, at + move)), first);
}
