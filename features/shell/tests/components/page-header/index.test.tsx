import { screen, within } from "@testing-library/react";

import { PageHeader } from "@/features/shell/components/page-header";
import { show } from "@/shared/tests/fixtures/show";

it("leads to the page's sections and to the sign-in, and has no login form", () => {
  show(<PageHeader locale="en" />);
  const nav = screen.getByRole("navigation", { name: "Main" });
  expect(within(nav).getByRole("link", { name: "Plans" })).toHaveAttribute("href", "/en#plans");
  expect(within(nav).getByRole("link", { name: "Sign in" })).toHaveAttribute("href", "/sign-in");
  expect(within(nav).queryByRole("link", { name: "How it works" })).toBeNull();
  expect(screen.queryByRole("textbox")).toBeNull();
});

it("leads home from the logo, also on a hub's page", () => {
  show(<PageHeader locale="ar" path="/features/tests" />, "ar");
  expect(screen.getByRole("banner").querySelector("a")).toHaveAttribute("href", "/ar");
});

it("offers the other language", () => {
  show(<PageHeader locale="ar" />, "ar");
  expect(screen.getByText("English").closest("a")).toHaveAttribute("href", "/en");
});

it("keeps the visitor on the same hub's page in the other language", () => {
  show(<PageHeader locale="en" path="/features/tests" />);
  expect(screen.getByRole("link", { current: "page" })).toHaveAttribute(
    "href",
    "/en/features/tests",
  );
  expect(screen.getByText("العربية").closest("a")).toHaveAttribute("href", "/ar/features/tests");
});

it("marks the sector whose page this is", () => {
  show(<PageHeader locale="en" path="/industries/banking" />);
  expect(screen.getByRole("link", { current: "page" })).toHaveAttribute(
    "href",
    "/en/industries/banking",
  );
});
