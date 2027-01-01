import { render } from "@testing-library/react";

import { Glyph } from "../../../src/base/icon/glyph";

it("draws its path, hidden from a screen reader, and turns when asked", () => {
  const { container } = render(<Glyph path="M0 0H1" isTurned />);
  const drawing = container.querySelector("svg");
  expect(drawing).toHaveAttribute("aria-hidden", "true");
  expect(drawing).toHaveAttribute("data-size", "medium");
  expect(drawing).toHaveAttribute("data-turned", "true");
  expect(container.querySelector("path")).toHaveAttribute("d", "M0 0H1");
});
