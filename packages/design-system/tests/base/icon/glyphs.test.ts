import { glyphs } from "../../../src/base/icon/glyphs";

it("holds one closed drawing for each icon", () => {
  for (const drawing of Object.values(glyphs)) expect(drawing).toMatch(/^M[\d\sA-Ze.-]+Z$/);
  expect(new Set(Object.values(glyphs)).size).toBe(Object.keys(glyphs).length);
});
