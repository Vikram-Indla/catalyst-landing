import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";

import { StoryFrame } from "../../../src/base/story-frame";

const steps = [
  { module: "STRATA", title: "A mess", body: "Nine files." },
  { module: "Test", title: "One failed", body: "It was fixed." },
];

it("holds every step's words from the start, the first one on", () => {
  render(
    <StoryFrame
      id="story"
      label="How it works"
      stage="Scene"
      steps={steps}
      modules={["STRATA", "Test"]}
      onPick={vi.fn()}
    />,
  );
  const [first, second] = screen.getAllByRole("heading", { level: 2 });
  expect(first?.parentElement).toHaveAttribute("data-on", "true");
  expect(second?.parentElement).toHaveAttribute("data-on", "false");
});

it("leads to a module when its mark is pressed", async () => {
  const onPick = vi.fn();
  render(
    <StoryFrame
      id="story"
      label="How it works"
      stage="Scene"
      steps={steps}
      modules={["STRATA", "Test"]}
      onPick={onPick}
    />,
  );
  const rail = screen.getByRole("navigation", { name: "How it works" });
  await userEvent.click(within(rail).getByRole("button", { name: "Test" }));
  expect(onPick).toHaveBeenCalledWith(1);
});
