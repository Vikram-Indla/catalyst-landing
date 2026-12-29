import { render, screen } from "@testing-library/react";

import { FieldLabel } from "../../../src/base/field-label";

it("marks a field that must be filled in, for the eye only", () => {
  render(<FieldLabel>Name</FieldLabel>);
  expect(screen.getByText("Name")).toHaveTextContent("Name*");
  expect(screen.getByText("*")).toHaveAttribute("aria-hidden", "true");
});
