import { render, screen } from "@testing-library/react";

import { ThemeToggle } from "@/features/shell/components/theme-toggle";

it("offers the dark theme on a light page", () => {
  render(<ThemeToggle toDark="Use dark" toLight="Use light" />);
  expect(screen.getByRole("button", { name: "Use dark" })).toBeVisible();
});
