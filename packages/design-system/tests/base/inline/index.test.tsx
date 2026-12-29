import { render, screen } from "@testing-library/react";

import { Inline } from "../../../src/base/inline";

it("keeps things at the start unless told to spread them", () => {
  const { rerender } = render(<Inline>One</Inline>);
  expect(screen.getByText("One")).toHaveAttribute("data-spread", "start");
  rerender(<Inline spread="between">One</Inline>);
  expect(screen.getByText("One")).toHaveAttribute("data-spread", "between");
});
