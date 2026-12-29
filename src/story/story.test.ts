import { describe, expect, it } from "vitest";

import { en } from "@/content/en";

import { DAYS, doneAt, jobs, jobMoved, LENGTH, PIECES, type Place, placeOf, stepAt, STEPS } from "./story";

const at = (n: number, t: number) => placeOf(n, t, { x: 0, y: 0, z: 0, out: 0, state: 0, size: 1, flip: 0 } satisfies Place);

describe("story", () => {
  it("has words for every step, and covers the eight modules in order before the result", () => {
    expect(en.journey.steps).toHaveLength(STEPS.length);
    expect([...new Set(STEPS.map((step) => step.module))]).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
    expect(en.journey.modules).toHaveLength(8);
  });

  it("rests each step while its own words are on screen", () => {
    STEPS.forEach((step, i) => expect(stepAt(step.rest)).toBe(i));
  });

  it("shows four of six pieces done on the board, as the first screen says, and all six before testing", () => {
    expect(doneAt(STEPS[4]!.rest)).toBe(0);
    expect(doneAt(STEPS[5]!.rest)).toBeCloseTo(4);
    expect(doneAt(STEPS[6]!.rest)).toBeCloseTo(PIECES);
  });

  it("never puts two pieces in one place when the ideas, the work, the board or the tests rest", () => {
    for (const step of [2, 3, 4, 5, 6, 7]) {
      const places = Array.from({ length: PIECES }, (_, n) => at(n, STEPS[step]!.rest)).map(({ x, y }) => `${x.toFixed(2)},${y.toFixed(2)}`);
      expect(new Set(places).size).toBe(PIECES);
    }
  });

  it("shares twenty jobs so that each of four people ends with five", () => {
    expect(jobs).toHaveLength(20);
    const held = [0, 0, 0, 0];
    jobs.forEach((job) => held[job.to]!++);
    expect(held).toEqual([5, 5, 5, 5]);
    expect(new Set(jobs.map((job) => `${job.to},${job.toRow}`)).size).toBe(20);
    jobs.forEach((job, i) => expect(jobMoved(i, STEPS[13]!.rest)).toBe(job.to === job.from ? 0 : 1));
  });

  it("ends on the target", () => {
    expect(DAYS[0]).toBe(30);
    expect(DAYS.at(-1)).toBe(10);
    expect(STEPS.at(-1)!.rest).toBe(LENGTH);
  });
});
