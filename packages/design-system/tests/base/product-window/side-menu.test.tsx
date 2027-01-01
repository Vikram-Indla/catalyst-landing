import { render, screen } from "@testing-library/react";

import { SideMenu } from "../../../src/base/product-window/side-menu";
import { example } from "./example";

it("opens the area of the page it is on and marks both", () => {
  render(<SideMenu {...example} />);
  const area = screen.getByText("Strategy");
  expect(area).toHaveAttribute("data-here", "true");
  expect(area.closest("details")).toHaveAttribute("open");
  expect(screen.getByText("Command Centre")).toHaveAttribute("data-current", "true");
  expect(screen.getByText("Themes")).toHaveAttribute("data-current", "false");
});

it("keeps the other areas closed, in one group so that one is open at a time", () => {
  render(<SideMenu {...example} />);
  const [open, closed] = ["Strategy", "Reporting"].map((name) =>
    screen.getByText(name).closest("details"),
  );
  expect(closed).not.toHaveAttribute("open");
  expect(closed?.getAttribute("name")).toBe(open?.getAttribute("name"));
});
