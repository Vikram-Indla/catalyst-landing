import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, vi } from "vitest";

import { Stage } from "@/features/story/components/story-section/stage";
import { useQuality } from "@/features/story/logic/use-quality";
import type { SceneFrame } from "@/features/story/scene/scene";

vi.mock("@/features/story/logic/use-quality", () => ({ useQuality: vi.fn() }));

function draw({ theme, onReady }: SceneFrame) {
  return (
    <button
      type="button"
      onClick={() => {
        onReady(true);
      }}
    >
      {theme}
    </button>
  );
}

const stage = {
  label: "The goal",
  title: "Approve permits in 10 days",
  items: ["Forms"],
  isRtl: false,
  isStill: false,
  draw,
};

afterEach(() => {
  vi.mocked(useQuality).mockReset();
});

it("keeps its drawing where there is no 3D", () => {
  render(<Stage {...stage} />);
  expect(screen.getByRole("img")).toHaveTextContent("Approve permits in 10 days");
  expect(screen.getByRole("img")).toHaveAttribute("data-ready", "false");
});

it("gives way to the scene once that is ready", async () => {
  vi.mocked(useQuality).mockReturnValue({ maxDpr: 1, hasShadows: false });
  render(<Stage {...stage} />);
  await userEvent.click(await screen.findByText("light"));
  expect(screen.getByRole("img")).toHaveAttribute("data-ready", "true");
});
