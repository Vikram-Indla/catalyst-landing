import { render, screen } from "@testing-library/react";

import { Badge } from "../../../src/base/badge";

it("shows its name, and its detail only when it has one", () => {
  const { rerender } = render(
    <Badge tone="sample" detail="Not agreed" testId="badge">
      Sample
    </Badge>,
  );
  expect(screen.getByTestId("badge")).toHaveTextContent("SampleNot agreed");
  expect(screen.getByTestId("badge")).toHaveAttribute("data-tone", "sample");
  rerender(
    <Badge tone="brand" testId="badge">
      Best
    </Badge>,
  );
  expect(screen.getByTestId("badge").children).toHaveLength(1);
});
