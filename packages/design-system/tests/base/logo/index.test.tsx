import { render } from "@testing-library/react";

import { Logo } from "../../../src/base/logo";

it("is a picture beside the name, silent to a screen reader", () => {
  const { container } = render(<Logo size="small" />);
  const mark = container.querySelector("svg");
  expect(mark).toHaveAttribute("aria-hidden", "true");
  expect(mark).toHaveAttribute("data-size", "small");
});
