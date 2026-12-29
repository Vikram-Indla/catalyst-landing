import { render, screen } from "@testing-library/react";

import { Lozenge } from "../../../src/base/product-window/lozenge";

it("takes its colour from the state", () => {
  render(<Lozenge state="doing">In progress</Lozenge>);
  expect(screen.getByText("In progress")).toHaveAttribute("data-state", "doing");
});
