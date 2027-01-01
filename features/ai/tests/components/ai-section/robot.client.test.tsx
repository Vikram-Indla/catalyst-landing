import { act, render, screen } from "@testing-library/react";
import { afterEach, vi } from "vitest";

import { Robot } from "@/features/ai/components/ai-section/robot.client";
import { useQuality } from "@/features/story/logic/use-quality";

vi.mock("@/features/story/logic/use-quality", () => ({ useQuality: vi.fn() }));
vi.mock("@/features/story/scene/robot/writer-scene", () => ({
  WriterScene: ({ theme }: { readonly theme: string }) => <p>{theme}</p>,
}));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.mocked(useQuality).mockReset();
});

it("comes only once the visitor is near", async () => {
  const seen: { tell?: (entries: readonly { isIntersecting: boolean }[]) => void } = {};
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe = vi.fn();
      disconnect = vi.fn();
      constructor(tell: (entries: readonly { isIntersecting: boolean }[]) => void) {
        seen.tell = tell;
      }
    },
  );
  vi.mocked(useQuality).mockReturnValue({ maxDpr: 1, hasShadows: false });
  render(<Robot isRtl={false} />);
  expect(screen.queryByText("light")).toBeNull();
  act(() => seen.tell?.([{ isIntersecting: true }]));
  expect(await screen.findByText("light")).toBeInTheDocument();
});
