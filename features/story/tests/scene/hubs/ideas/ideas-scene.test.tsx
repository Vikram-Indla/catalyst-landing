import type { PropsWithChildren } from "react";
import { vi } from "vitest";

import { IdeasScene } from "@/features/story/scene/hubs/ideas/ideas-scene";

import { tellStory } from "../tell-story";

vi.mock("@/features/story/scene/scene", () => ({
  Scene: ({ children }: PropsWithChildren) => children,
}));

it.each(["en", "ar"] as const)("has a picture for each of its six steps (%s)", async (locale) => {
  const pictures = await tellStory(IdeasScene, "ideas", locale);
  expect(pictures.every((seen) => seen > 5)).toBe(true);
});
