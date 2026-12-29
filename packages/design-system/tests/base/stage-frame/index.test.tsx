import { render, screen } from "@testing-library/react";

import { StageFrame } from "../../../src/base/stage-frame";

it("is one picture that keeps its drawing until the scene is ready", () => {
  const props = { label: "The story", title: "Goal", items: ["Form", "Check"] };
  const { rerender } = render(<StageFrame {...props} isReady={false} />);
  const picture = screen.getByRole("img", { name: "The story" });
  expect(picture).toHaveTextContent("GoalFormCheck");
  expect(picture).toHaveAttribute("data-ready", "false");
  rerender(
    <StageFrame {...props} isReady>
      Scene
    </StageFrame>,
  );
  expect(picture).toHaveAttribute("data-ready", "true");
  expect(picture).toHaveTextContent("Scene");
});
