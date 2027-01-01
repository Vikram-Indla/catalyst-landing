import { render, screen } from "@testing-library/react";

import { RobotStand } from "../../../src/base/robot-stand";

it("keeps its robot from screen readers", () => {
  render(<RobotStand isReady>Robot</RobotStand>);
  const stand = screen.getByText("Robot");
  expect(stand).toHaveAttribute("aria-hidden", "true");
  expect(stand).toHaveAttribute("data-ready", "true");
});
