import { kinds } from "@/features/story/logic/kinds";
import { glyphs } from "@/packages/design-system/src/base/icon/glyphs";

it("shows every kind with an icon of Catalyst", () => {
  for (const { icon } of Object.values(kinds)) expect(glyphs[icon]).not.toBe("");
});
