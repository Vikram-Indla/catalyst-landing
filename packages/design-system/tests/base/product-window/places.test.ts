import { linkPath, rowOf } from "../../../src/base/product-window/places";

it("runs a line from the middle of the card above to the middle of this one", () => {
  expect(linkPath({ column: 1, under: 3 })).toBe("M4 0C4 0.6 2 0.4 2 1");
  expect(linkPath({ column: 13 })).toBe("M14 0C14 0.6 14 0.4 14 1");
});

it("stands themes over OKRs over key results", () => {
  expect(rowOf.theme).toBeLessThan(rowOf.okr);
  expect(rowOf.okr).toBeLessThan(rowOf.keyResult);
});
