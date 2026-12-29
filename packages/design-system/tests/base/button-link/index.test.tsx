import { render, screen } from "@testing-library/react";

import { ButtonLink } from "../../../src/base/button-link";

it("is a link with the look of the button", () => {
  render(
    <ButtonLink href="#request" appearance="primary" isFull>
      Request access
    </ButtonLink>,
  );
  const link = screen.getByRole("link", { name: "Request access" });
  expect(link).toHaveAttribute("href", "#request");
  expect(link).toHaveAttribute("data-appearance", "primary");
  expect(link).toHaveAttribute("data-full", "true");
});
