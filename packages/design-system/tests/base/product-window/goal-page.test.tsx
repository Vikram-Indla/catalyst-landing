import { render, screen } from "@testing-library/react";

import { GoalPage } from "../../../src/base/product-window/goal-page";
import { example } from "./example";

it("shows the goal, its figures and the work that moves it", () => {
  const { container } = render(<GoalPage content={example} dir="ltr" />);
  expect(screen.getByText("STRATA / OKRs")).toBeVisible();
  expect(screen.getByText("Now").parentElement).toHaveAttribute("data-main", "true");
  expect(screen.getByText("PRM-2").parentElement).toHaveTextContent("PRM-2CheckTo doOK");
  expect(container.querySelector(".progressDone")).toHaveAttribute("width", "50");
});
