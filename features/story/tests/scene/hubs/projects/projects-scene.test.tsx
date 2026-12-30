import type { PropsWithChildren } from "react";
import { vi } from "vitest";

import { ProjectsScene } from "@/features/story/scene/hubs/projects/projects-scene";

import { tellStory } from "../tell-story";

vi.mock("@/features/story/scene/scene", () => ({
  Scene: ({ children }: PropsWithChildren) => children,
}));

it.each(["en", "ar"] as const)("has a picture for each of its six steps (%s)", async (locale) => {
  const pictures = await tellStory(ProjectsScene, "projects", locale);
  expect(pictures.every((seen) => seen > 5)).toBe(true);
});
