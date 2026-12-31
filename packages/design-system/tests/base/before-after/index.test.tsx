import { render, screen } from "@testing-library/react";

import { BeforeAfter } from "../../../src/base/before-after";

it("tells how it is before and how it is after", () => {
  render(
    <BeforeAfter
      name="Reports"
      before={{ label: "Today", text: "Weeks of calls" }}
      after={{ label: "With Catalyst", text: "Ready every morning" }}
    >
      STRATA
    </BeforeAfter>,
  );
  expect(screen.getByRole("heading", { name: "Reports" })).toBeVisible();
  expect(screen.getAllByRole("term").map((term) => term.textContent)).toEqual([
    "Today",
    "With Catalyst",
  ]);
  expect(screen.getByText("Ready every morning")).toBeVisible();
  expect(screen.getByText("STRATA")).toBeVisible();
});
