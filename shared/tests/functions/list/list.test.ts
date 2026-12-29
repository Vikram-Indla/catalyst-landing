import { nth, range } from "@/shared/functions/list/list";

it("gives an item that is there and says when it is not", () => {
  expect(nth(["a", "b"], 1)).toBe("b");
  expect(nth([0], 0)).toBe(0);
  expect(() => nth(["a"], 3)).toThrow("No item 3 in a list of 1");
});

it("counts from nothing", () => {
  expect(range(3)).toEqual([0, 1, 2]);
  expect(range(0)).toEqual([]);
});
