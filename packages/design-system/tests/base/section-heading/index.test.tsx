import { render, screen } from "@testing-library/react";

import { SectionHeading } from "../../../src/base/section-heading";

it("opens a section, with a sentence only when there is one", () => {
  const { rerender } = render(<SectionHeading id="t" title="Plans" lede="Start small." />);
  expect(screen.getByRole("heading", { level: 2, name: "Plans" })).toHaveAttribute("id", "t");
  expect(screen.getByText("Start small.")).toBeVisible();
  rerender(<SectionHeading id="t" title="Plans" />);
  expect(screen.queryByText("Start small.")).toBeNull();
});
