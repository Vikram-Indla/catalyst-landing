import { isSector, sectorLooks, sectorPath, sectorSlugs } from "@/shared/functions/sectors/sectors";

it("knows its sectors, their looks and their pages", () => {
  expect(Object.keys(sectorLooks)).toEqual([...sectorSlugs]);
  expect(isSector("banking")).toBe(true);
  expect(isSector("nothing")).toBe(false);
  expect(sectorPath("telecom")).toBe("/industries/telecom");
});
