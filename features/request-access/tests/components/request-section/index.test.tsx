import { screen, within } from "@testing-library/react";

import { RequestSection } from "@/features/request-access/components/request-section";
import { show } from "@/shared/tests/fixtures/show";

it("says what happens next beside the form, and where to go with an account", () => {
  show(<RequestSection />);
  const region = screen.getByRole("region", { name: "Ask for access to Catalyst." });
  expect(within(region).getAllByRole("listitem")).toHaveLength(3);
  expect(within(region).getByRole("form")).toBeVisible();
  expect(within(region).getByRole("link", { name: "Sign in" })).toHaveAttribute("href", "/sign-in");
});
