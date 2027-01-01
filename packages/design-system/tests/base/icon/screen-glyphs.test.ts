import { glyphs } from "../../../src/base/icon/glyphs";
import { screenGlyphs } from "../../../src/base/icon/screen-glyphs";

it("has the page's own icons and the product's, each a path", () => {
  expect(screenGlyphs).toMatchObject(glyphs);
  for (const path of Object.values(screenGlyphs)) expect(path).toMatch(/^[Mm]/);
});
