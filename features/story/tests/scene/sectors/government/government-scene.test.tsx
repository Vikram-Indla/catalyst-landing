import type { PropsWithChildren } from "react";
import { vi } from "vitest";

import { GovernmentScene } from "@/features/story/scene/sectors/government/government-scene";

import { tellStory } from "../../hubs/tell-story";

vi.mock("@/features/story/scene/scene", () => ({
  Scene: ({ children }: PropsWithChildren) => children,
}));

it.each(["en", "ar"] as const)("has a picture for each of its six steps (%s)", async (locale) => {
  const pictures = await tellStory(GovernmentScene, "government", locale);
  expect(pictures.every((seen) => seen > 5)).toBe(true);
});
