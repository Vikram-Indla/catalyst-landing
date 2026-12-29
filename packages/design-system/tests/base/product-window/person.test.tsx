import { render, screen } from "@testing-library/react";

import { Person } from "../../../src/base/product-window/person";

it("shows someone's initials", () => {
  render(<Person>SA</Person>);
  expect(screen.getByText("SA")).toBeVisible();
});
