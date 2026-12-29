import { render, screen } from "@testing-library/react";

import { Lozenge } from "../../../src/base/product-window/lozenge";

it("shows the state in words", () => {
  render(<Lozenge>Activated</Lozenge>);
  expect(screen.getByText("Activated")).toBeVisible();
});
