import { render, screen } from "@testing-library/react";

import { VisuallyHidden } from "../../../src/base/visually-hidden";

it("is there for a screen reader", () => {
  render(
    <button type="button">
      Request<VisuallyHidden>: Pro</VisuallyHidden>
    </button>,
  );
  expect(screen.getByRole("button")).toHaveAccessibleName("Request: Pro");
});
