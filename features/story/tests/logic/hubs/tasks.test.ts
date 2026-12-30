import { doneAt, late, share, tasks, week } from "@/features/story/logic/hubs/tasks";

const ownedBy = (when: "before" | "after") =>
  [0, 1, 2, 3].map((person) => tasks.filter((task) => task[when].person === person).length);

it("goes from uneven piles to fair shares", () => {
  expect(ownedBy("before")).toEqual([3, 9, 6, 2]);
  expect(ownedBy("after")).toEqual([share, share, share, share]);
  expect(
    new Set(tasks.map(({ after }) => `${String(after.person)} ${String(after.row)}`)).size,
  ).toBe(20);
});

it("has as many late tasks as its chart begins with, and ends with all done", () => {
  expect(tasks.filter(({ isLate }) => isLate)).toHaveLength(late[0] ?? 0);
  expect(week).toHaveLength(9);
  expect(doneAt(6)).toBe(20);
});
