import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { vi } from "vitest";

import { Scene } from "@/features/story/scene/scene";

interface CanvasStandIn {
  readonly frameloop: string;
  readonly dpr: unknown;
  readonly shadows: unknown;
  readonly children: ReactNode;
}

vi.mock("@react-three/fiber", () => ({
  Canvas: ({ frameloop, dpr, shadows, children }: CanvasStandIn) => (
    <div
      data-testid="canvas"
      data-loop={frameloop}
      data-dpr={JSON.stringify(dpr)}
      data-shadows={shadows !== false}
    >
      {children}
    </div>
  ),
}));
vi.mock("@/features/story/scene/rig", () => ({ Rig: () => null }));
vi.mock("@/features/story/scene/world", () => ({
  World: ({ children }: { readonly children: ReactNode }) => children,
}));
vi.mock("@/features/story/scene/pace", () => ({
  Pace: ({ onSlow }: { readonly onSlow: () => void }) => (
    <button type="button" onClick={onSlow}>
      Slow
    </button>
  ),
}));

const scene = {
  zoomAt: () => 1,
  children: "Story",
  theme: "light",
  isLive: true,
  isStill: false,
  isRtl: false,
  isNarrow: false,
  quality: { maxDpr: 1.75, hasShadows: true },
  onReady: vi.fn(),
};

it("draws all the time, when asked, or not at all", () => {
  const { rerender } = render(<Scene {...scene} />);
  const canvas = screen.getByTestId("canvas");
  expect(canvas).toHaveAttribute("data-loop", "always");
  expect(canvas).toHaveAttribute("data-shadows", "true");
  rerender(<Scene {...scene} isStill />);
  expect(canvas).toHaveAttribute("data-loop", "demand");
  expect(screen.queryByRole("button")).toBeNull();
  rerender(<Scene {...scene} isLive={false} quality={{ maxDpr: 1, hasShadows: false }} />);
  expect(canvas).toHaveAttribute("data-loop", "never");
  expect(canvas).toHaveAttribute("data-shadows", "false");
});

it("draws fewer points once the frames come slowly", async () => {
  render(<Scene {...scene} />);
  expect(screen.getByTestId("canvas")).toHaveAttribute("data-dpr", "[1,1.75]");
  await userEvent.click(screen.getByRole("button", { name: "Slow" }));
  expect(screen.getByTestId("canvas")).toHaveAttribute("data-dpr", "1");
});
