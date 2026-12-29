import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach } from "vitest";

import { Toggle } from "@/features/shell/components/theme-toggle/toggle.client";

afterEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.theme;
});

it("changes the page and is named after what it will do next", async () => {
  render(<Toggle toDark="Use dark" toLight="Use light" />);
  await userEvent.click(screen.getByRole("button", { name: "Use dark" }));
  expect(document.documentElement.dataset.theme).toBe("dark");
  await userEvent.click(screen.getByRole("button", { name: "Use light" }));
  expect(document.documentElement.dataset.theme).toBe("light");
});
