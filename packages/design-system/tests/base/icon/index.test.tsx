import { render } from "@testing-library/react";

import { Icon } from "../../../src/base/icon";
import { glyphs } from "../../../src/base/icon/glyphs";

it("draws the named glyph and is silent to a screen reader", () => {
  const { container } = render(<Icon name="menu" size="large" isTurned />);
  const svg = container.querySelector("svg");
  expect(svg).toHaveAttribute("aria-hidden", "true");
  expect(svg).toHaveAttribute("data-size", "large");
  expect(svg).toHaveAttribute("data-turned", "true");
  expect(container.querySelector("path")).toHaveAttribute("d", glyphs.menu);
});
