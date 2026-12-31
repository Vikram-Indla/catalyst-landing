import type { PropsWithChildren } from "react";
import { vi } from "vitest";

import { BankingScene } from "@/features/story/scene/sectors/banking/banking-scene";

import { tellStory } from "../../hubs/tell-story";

vi.mock("@/features/story/scene/scene", () => ({
  Scene: ({ children }: PropsWithChildren) => children,
}));

it.each(["en", "ar"] as const)("has a picture for each of its six steps (%s)", async (locale) => {
  const pictures = await tellStory(BankingScene, "banking", locale);
  expect(pictures.every((seen) => seen > 5)).toBe(true);
});
