import { render, screen } from "@testing-library/react";

import { PlaceLink } from "../../../src/base/place-link";

it("leads to a page and says when the visitor is on it", () => {
  const place = { name: "Tests", line: "Know what works", icon: "flask", tone: "teal" } as const;
  render(
    <>
      <PlaceLink {...place} href="/tests" />
      <PlaceLink {...place} name="Ideas" href="/ideas" isHere />
    </>,
  );
  const [tests, ideas] = screen.getAllByRole("link");
  expect(tests).toHaveAttribute("href", "/tests");
  expect(tests).not.toHaveAttribute("aria-current");
  expect(ideas).toHaveAttribute("aria-current", "page");
});
