import type { ReactNode } from "react";
import { vi } from "vitest";

import { StrataScene } from "@/features/story/scene/strata-scene";
import { messagesFor } from "@/shared/i18n/messages";

import { play, shownIn } from "./play";

vi.mock("@/features/story/scene/scene", () => ({
  Scene: ({ children }: { readonly children: ReactNode }) => children,
}));

it("holds the whole story of STRATA", async () => {
  const { root, at } = await play(
    <StrataScene
      theme="light"
      isLive
      isStill={false}
      isRtl={false}
      isNarrow={false}
      quality={{ maxDpr: 1, hasShadows: false }}
      onReady={vi.fn()}
      words={messagesFor("en")}
    />,
  );
  for (const moment of [0.5, 3.4, 5.5, 8, 9.5, 11]) {
    await at(moment, 1);
    expect(shownIn(root)).toBeGreaterThan(5);
  }
});
