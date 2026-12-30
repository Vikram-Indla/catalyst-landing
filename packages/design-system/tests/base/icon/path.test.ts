import { glyphs } from "../../../src/base/icon/glyphs";
import { iconPath } from "../../../src/base/icon/path";

it("hands out the outline that the page itself draws", () => {
  expect(iconPath("bug")).toBe(glyphs.bug);
});
