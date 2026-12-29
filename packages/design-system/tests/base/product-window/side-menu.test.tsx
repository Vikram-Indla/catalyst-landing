import { render, screen } from "@testing-library/react";

import { SideMenu } from "../../../src/base/product-window/side-menu";
import { example } from "./example";

it("opens the first area and marks where the screen is", () => {
  render(<SideMenu {...example} />);
  expect(screen.getByText("Strategy")).toHaveAttribute("data-open", "true");
  expect(screen.getByText("Reporting")).toHaveAttribute("data-open", "false");
  expect(screen.getByText("Command Centre")).toHaveAttribute("data-current", "true");
  expect(screen.getAllByText("Themes")).toHaveLength(1);
});
