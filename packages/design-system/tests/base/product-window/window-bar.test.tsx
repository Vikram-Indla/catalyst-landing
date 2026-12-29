import { render, screen } from "@testing-library/react";

import { WindowBar } from "../../../src/base/product-window/window-bar";

it("shows the product's bar without giving the visitor anything to press", () => {
  render(<WindowBar search="Search" create="Create" person="SA" />);
  expect(screen.getByText("Create")).toBeVisible();
  expect(screen.queryByRole("button", { hidden: true })).toBeNull();
});
