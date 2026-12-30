import { hubLooks, hubPath, hubSlugs, isHub } from "@/shared/functions/hubs/hubs";

it("knows its hubs, their looks and their pages", () => {
  expect(Object.keys(hubLooks)).toEqual([...hubSlugs]);
  expect(isHub("tests")).toBe(true);
  expect(isHub("nothing")).toBe(false);
  expect(hubPath("folio")).toBe("/features/folio");
});
