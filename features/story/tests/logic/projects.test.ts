import { range } from "@/shared/functions/list/list";
import {
  blocked,
  blocker,
  datesAt,
  doneAt,
  fixedAt,
  landedAt,
  planOf,
  projectCount,
  shownAt,
  standingOf,
  todayAt,
} from "@/features/story/logic/projects";
import { strataTime } from "@/features/story/logic/steps";
import { messagesFor } from "@/shared/i18n/messages";

const [claimed, shown, fixed] = [strataTime.restOf(3), strataTime.restOf(5), strataTime.restOf(6)];

it("has a name for every project", () => {
  expect(messagesFor("en").story.scene.projects).toHaveLength(projectCount);
});

it("lets every project claim to be on track until they share a calendar", () => {
  for (const n of range(projectCount)) {
    expect(standingOf(n, claimed)).toBe("claimed");
    expect([landedAt(n, claimed), landedAt(n, shown)]).toEqual([0, 1]);
  }
});

it("then shows one late by 45 days and two that start only after it", () => {
  expect([shownAt(shown), fixedAt(shown)]).toEqual([1, 0]);
  expect(standingOf(blocker, shown)).toBe("late");
  const [, end] = datesAt(blocker, shown);
  expect((end - planOf(blocker)[1]) * 30).toBeCloseTo(45);
  for (const n of blocked) {
    expect(standingOf(n, shown)).toBe("waiting");
    expect(datesAt(n, shown)[0]).toBeGreaterThan(end);
    expect(planOf(n)[0]).toBeLessThan(end);
  }
});

it("is back on its first plan after the fix, and done as the year moves on", () => {
  for (const n of range(projectCount)) expect(datesAt(n, fixed)).toEqual(planOf(n));
  expect(todayAt(fixed)).toBeGreaterThan(todayAt(shown));
  expect([doneAt(claimed), doneAt(fixed)]).toEqual([0, projectCount]);
});
