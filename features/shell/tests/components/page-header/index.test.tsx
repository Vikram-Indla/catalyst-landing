import { screen, within } from "@testing-library/react";

import { PageHeader } from "@/features/shell/components/page-header";
import { show } from "@/shared/tests/fixtures/show";

it("leads to the page's sections and to the sign-in, and has no login form", () => {
  show(<PageHeader locale="en" />);
  const nav = screen.getByRole("navigation", { name: "Main" });
  expect(within(nav).getByRole("link", { name: "Plans" })).toHaveAttribute("href", "#plans");
  expect(within(nav).getByRole("link", { name: "Sign in" })).toHaveAttribute("href", "/sign-in");
  expect(screen.queryByRole("textbox")).toBeNull();
});

it("offers the other language", () => {
  show(<PageHeader locale="ar" />, "ar");
  expect(screen.getByText("English").closest("a")).toHaveAttribute("href", "/en");
});
