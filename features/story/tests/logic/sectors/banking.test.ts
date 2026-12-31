import {
  doneAt,
  duties,
  dutyAt,
  leftAt,
  passedAt,
  rule,
} from "@/features/story/logic/sectors/banking";

it("shows the numbers the words speak of", () => {
  expect(duties).toHaveLength(24);
  expect(leftAt(0)).toBe(90);
  expect(rule.days - rule.ready).toBe(8);
  expect([3, 3.68].map(passedAt)).toEqual([0, 18]);
  expect([5, 5.68].map(doneAt)).toEqual([0, 24]);
});

it("gives each task a place of its own", () => {
  const places = duties.map(({ department, row }) => Object.values(dutyAt(department, row)).join());
  expect(new Set(places).size).toBe(duties.length);
});
