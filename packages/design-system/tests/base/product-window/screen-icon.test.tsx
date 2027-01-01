import { render } from "@testing-library/react";

import { screenGlyphs } from "../../../src/base/icon/screen-glyphs";
import { ScreenIcon } from "../../../src/base/product-window/screen-icon";

it("draws the product's own icon", () => {
  const { container } = render(<ScreenIcon name="link" size="small" />);
  expect(container.querySelector("path")).toHaveAttribute("d", screenGlyphs.link);
  expect(container.querySelector("svg")).toHaveAttribute("data-size", "small");
});
