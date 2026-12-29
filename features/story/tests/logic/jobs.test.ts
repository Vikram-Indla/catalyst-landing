import { heldBy, isLate, jobLanded, jobMoved, jobs, lateAt } from "@/features/story/logic/jobs";
import { restOf } from "@/features/story/logic/steps";

const people = [0, 1, 2, 3];
const [uneven, even] = [restOf(12), restOf(13)];

it("drops twenty jobs on four people, nine of them on one", () => {
  expect(jobs).toHaveLength(20);
  expect(people.map((person) => Math.round(heldBy(person, uneven)))).toEqual([9, 3, 6, 2]);
  expect(lateAt(uneven)).toBe(5);
});

it("ends with five each and none late", () => {
  expect(people.map((person) => Math.round(heldBy(person, even)))).toEqual([5, 5, 5, 5]);
  expect(lateAt(even)).toBeCloseTo(0);
  expect(new Set(jobs.map(({ to, toRow }) => `${to}-${toRow}`)).size).toBe(20);
});

it("moves only the jobs that are late", () => {
  for (const job of jobs) {
    expect(jobLanded(job, 8)).toBe(0);
    expect(jobLanded(job, uneven)).toBe(1);
    expect(jobMoved(job, even)).toBe(isLate(job) ? 1 : 0);
  }
});
