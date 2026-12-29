import { screen } from "@testing-library/react";

import { PlanCard } from "@/features/plans/components/plan-card";
import { pricing } from "@/features/plans/plans";
import { nth } from "@/shared/functions/list/list";
import { show } from "@/shared/tests/fixtures/show";

it("gives only the recommended plan the main button and the badge", () => {
  show(<PlanCard plan={nth(pricing.plans, 1)} locale="en" />);
  const button = screen.getByRole("link", { name: "Request access: Pro" });
  expect(button).toHaveAttribute("data-appearance", "primary");
  expect(screen.getByText("Most complete")).toBeVisible();
});

it("keeps the others quiet, each with a name of its own", () => {
  show(<PlanCard plan={nth(pricing.plans, 0)} locale="en" />);
  const button = screen.getByRole("link", { name: "Request access: Basic" });
  expect(button).toHaveAttribute("data-appearance", "default");
  expect(screen.queryByText("Most complete")).toBeNull();
});
