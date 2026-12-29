import { render, screen } from "@testing-library/react";

import { Text } from "../../../src/base/text";

it("is a paragraph in the page's usual size unless told otherwise", () => {
  const { rerender } = render(<Text>Words</Text>);
  expect(screen.getByText("Words").tagName).toBe("P");
  expect(screen.getByText("Words")).toHaveAttribute("data-size", "large");
  rerender(
    <Text as="span" size="medium" tone="subtle" reserveLines={2}>
      Words
    </Text>,
  );
  expect(screen.getByText("Words").tagName).toBe("SPAN");
  expect(screen.getByText("Words")).toHaveAttribute("data-reserve", "2");
});
