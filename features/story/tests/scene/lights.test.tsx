import { DirectionalLight } from "three";

import { Lights } from "@/features/story/scene/lights";

import { play } from "./play";

it.each([true, false])("casts shadows only where the device can (%s)", async (hasShadows) => {
  const { root } = await play(<Lights hasShadows={hasShadows} />);
  const sun = root.children.find((light) => light instanceof DirectionalLight);
  expect(sun?.castShadow).toBe(hasShadows);
});
