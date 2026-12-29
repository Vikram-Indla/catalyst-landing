import { render, screen } from "@testing-library/react";

import { FieldError } from "../../../src/base/field-error";

it("shows only when there is something wrong", () => {
  const { container, rerender } = render(<FieldError id="e">{undefined}</FieldError>);
  expect(container).toBeEmptyDOMElement();
  rerender(<FieldError id="e">Too short</FieldError>);
  expect(screen.getByText("Too short")).toHaveAttribute("id", "e");
});
