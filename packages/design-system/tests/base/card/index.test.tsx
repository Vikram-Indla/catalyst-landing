import { render, screen } from "@testing-library/react";

import { Card } from "../../../src/base/card";

it("is a plain surface unless it is given another tone", () => {
  const { rerender } = render(<Card>One</Card>);
  expect(screen.getByText("One")).toHaveAttribute("data-tone", "surface");
  rerender(<Card tone="chosen">One</Card>);
  expect(screen.getByText("One")).toHaveAttribute("data-tone", "chosen");
});
