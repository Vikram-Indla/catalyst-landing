import { render, screen } from "@testing-library/react";

import { Stack } from "../../../src/base/stack";

it("keeps things a token apart", () => {
  const { rerender } = render(<Stack>One</Stack>);
  expect(screen.getByText("One")).toHaveAttribute("data-gap", "200");
  rerender(<Stack gap="600">One</Stack>);
  expect(screen.getByText("One")).toHaveAttribute("data-gap", "600");
});
