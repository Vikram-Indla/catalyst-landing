import type { PropsWithChildren } from "react";
import { vi } from "vitest";

import { TelecomScene } from "@/features/story/scene/sectors/telecom/telecom-scene";

import { tellStory } from "../../hubs/tell-story";

vi.mock("@/features/story/scene/scene", () => ({
  Scene: ({ children }: PropsWithChildren) => children,
}));

it.each(["en", "ar"] as const)("has a picture for each of its six steps (%s)", async (locale) => {
  const pictures = await tellStory(TelecomScene, "telecom", locale);
  expect(pictures.every((seen) => seen > 5)).toBe(true);
});
