import { render, screen } from "@testing-library/react";

import { Point } from "../../../src/base/point";

it("is a name with a sentence under it", () => {
  render(<Point name="Audit history" text="Only ever added to." />);
  expect(screen.getByRole("heading", { level: 3, name: "Audit history" })).toBeVisible();
  expect(screen.getByText("Only ever added to.")).toBeVisible();
});
