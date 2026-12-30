import { Emblem } from "@/features/story/scene/kit/emblem";
import { colourOf } from "@/features/story/scene/kit/palette";

it("draws an icon in a colour of its own", () => {
  const emblem = new Emblem("bug", "on-badge");
  expect(emblem.material.color.equals(colourOf("ink-on-badge"))).toBe(true);
  expect(emblem.material.map).not.toBeNull();
  emblem.dispose();
});
