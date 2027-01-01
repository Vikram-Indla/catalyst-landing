import { act, render } from "@testing-library/react";
import { vi } from "vitest";

import { Writer, WriterScene } from "@/features/story/scene/robot/writer-scene";

import { seenAt } from "../play";

vi.mock("@react-three/fiber", async (load) => ({
  ...(await load<typeof import("@react-three/fiber")>()),
  Canvas: ({ frameloop }: { readonly frameloop: string }) => <p>{frameloop}</p>,
}));

it("draws the robot with its sheets", async () => {
  const [seen = 0] = await seenAt(<Writer />, [0]);
  expect(seen).toBeGreaterThan(8);
});

it.each([
  { isLive: true, isStill: false, loop: "always" },
  { isLive: false, isStill: false, loop: "never" },
  { isLive: true, isStill: true, loop: "demand" },
])("draws $loop", async ({ isLive, isStill, loop }) => {
  const onReady = vi.fn();
  const { getByText, unmount } = render(
    <WriterScene
      theme="light"
      isLive={isLive}
      isStill={isStill}
      isRtl={false}
      quality={{ maxDpr: 1, hasShadows: false }}
      onReady={onReady}
    />,
  );
  expect(getByText(loop)).toBeInTheDocument();
  await act(() => new Promise((done) => requestAnimationFrame(done)));
  expect(onReady).toHaveBeenCalledWith(true);
  unmount();
});
