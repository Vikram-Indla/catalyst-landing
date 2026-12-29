import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, vi } from "vitest";

import { Stage } from "@/features/story/components/story-section/stage";
import { useQuality } from "@/features/story/logic/use-quality";
import { messagesFor } from "@/shared/i18n/messages";

interface SceneStandIn {
  readonly theme: string;
  readonly onReady: (isReady: boolean) => void;
}

vi.mock("@/features/story/logic/use-quality", () => ({ useQuality: vi.fn() }));
vi.mock("@/features/story/scene/scene", () => ({
  Scene: ({ theme, onReady }: SceneStandIn) => (
    <button
      type="button"
      onClick={() => {
        onReady(true);
      }}
    >
      {theme}
    </button>
  ),
}));

afterEach(() => {
  vi.mocked(useQuality).mockReset();
});

it("keeps its drawing where there is no 3D", () => {
  render(<Stage words={messagesFor("en")} isRtl={false} isStill={false} />);
  expect(screen.getByRole("img")).toHaveTextContent("Approve permits in 10 days");
  expect(screen.getByRole("img")).toHaveAttribute("data-ready", "false");
});

it("gives way to the scene once that is ready", async () => {
  vi.mocked(useQuality).mockReturnValue({ maxDpr: 1, hasShadows: false });
  render(<Stage words={messagesFor("en")} isRtl={false} isStill={false} />);
  await userEvent.click(await screen.findByText("light"));
  expect(screen.getByRole("img")).toHaveAttribute("data-ready", "true");
});
