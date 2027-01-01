import { nth } from "@/shared/functions/list/list";

import { ramp } from "./easing";

/** A moment of a path and the value there. */
export type Mark = readonly [at: number, value: number];

function paceOf([from, before]: Mark, [to, after]: Mark): number {
  return (after - before) / (to - from);
}

function slopeAt(marks: readonly Mark[], n: number): number {
  const [before, here, after] = [marks[n - 1], nth(marks, n), marks[n + 1]];
  if (before === undefined || after === undefined) return 0;
  const [into, out] = [paceOf(before, here), paceOf(here, after)];
  return into * out <= 0 ? 0 : (2 * into * out) / (into + out);
}

/** The value of a path at a moment: one smooth curve through every mark, which never swings past any of them. */
export function glideThrough(marks: readonly Mark[], t: number): number {
  const next = marks.findIndex(([at]) => at > t);
  if (next === 0) return nth(marks, 0)[1];
  if (next === -1) return nth(marks, marks.length - 1)[1];
  const [[from, a], [to, b]] = [nth(marks, next - 1), nth(marks, next)];
  const k = ramp(t, from, to);
  const long = to - from;
  const [rise, fall] = [k * k * (3 - 2 * k), k * (1 - k)];
  return (
    a +
    (b - a) * rise +
    fall * long * ((1 - k) * slopeAt(marks, next - 1) - k * slopeAt(marks, next))
  );
}
