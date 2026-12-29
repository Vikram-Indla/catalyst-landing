import { render, screen } from "@testing-library/react";

import { Price } from "../../../src/base/price";

it("says the amount and what it buys together", () => {
  render(<Price amount="SAR 49" note="per user" />);
  expect(screen.getByText("SAR 49").parentElement).toHaveTextContent("SAR 49per user");
});
