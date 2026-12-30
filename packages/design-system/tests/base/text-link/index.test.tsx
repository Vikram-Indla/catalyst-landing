import { render, screen } from "@testing-library/react";

import { TextLink } from "../../../src/base/text-link";

it("has an arrow only when it stands alone", () => {
  const { container, rerender } = render(<TextLink href="/sign-in">Sign in</TextLink>);
  expect(screen.getByRole("link", { name: "Sign in" })).toHaveAttribute("href", "/sign-in");
  expect(container.querySelector("svg")).toBeNull();
  rerender(
    <TextLink href="#story" look="arrow">
      Sign in
    </TextLink>,
  );
  expect(container.querySelector("svg")).toHaveAttribute("data-turned", "true");
  rerender(
    <TextLink href="/sign-in" isAway>
      Sign in
    </TextLink>,
  );
  expect(screen.getByRole("link", { name: "Sign in" })).toHaveAttribute("href", "/sign-in");
});
