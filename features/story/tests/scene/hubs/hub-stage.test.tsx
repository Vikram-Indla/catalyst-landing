import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { vi } from "vitest";

import { HubStage } from "@/features/story/scene/hubs/hub-stage";

interface SceneStandIn {
  readonly zoomAt: (t: number) => number;
  readonly children: ReactNode;
}

vi.mock("@/features/story/scene/scene", () => ({
  Scene: ({ zoomAt, children }: SceneStandIn) => (
    <p>
      {children} {[0, 3, 6].map(zoomAt).join()}
    </p>
  ),
}));

it("is seen from one steady distance", () => {
  render(
    <HubStage
      theme="light"
      isLive
      isStill={false}
      isRtl={false}
      isNarrow={false}
      quality={{ maxDpr: 1, hasShadows: false }}
      onReady={vi.fn()}
    >
      Story
    </HubStage>,
  );
  expect(screen.getByText("Story 1,1,1")).toBeVisible();
});
