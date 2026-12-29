import { render } from "@testing-library/react";

import { Split } from "../../../src/base/split";

it("keeps the start part first", () => {
  const { container, rerender } = render(<Split start="A" end="B" />);
  expect(container).toHaveTextContent("AB");
  expect(container.firstElementChild).toHaveAttribute("data-share", "even");
  rerender(<Split share="end" align="center" start="A" end="B" />);
  expect(container.firstElementChild).toHaveAttribute("data-share", "end");
  expect(container.firstElementChild).toHaveAttribute("data-align", "center");
});
