import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { ComponentProps } from "react";

import { Frame } from "../../../src/base/top-bar/frame.client";

const bar: ComponentProps<typeof Frame> = {
  label: "Page",
  openLabel: "Open menu",
  closeLabel: "Close menu",
  menus: [
    {
      label: "Features",
      places: [
        {
          href: "/en/features/tests",
          name: "Tests",
          line: "Know what works",
          icon: "flask",
          tone: "teal",
          isHere: false,
        },
      ],
    },
  ],
  links: [{ href: "#plans", label: "Plans" }],
  signIn: { href: "/sign-in", label: "Sign in" },
  brand: "Catalyst",
  tools: "Tools",
  action: "Action",
};

it("closes its menu with Escape and gives the focus back", async () => {
  render(<Frame {...bar} />);
  await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
  expect(screen.getByRole("navigation", { name: "Page" })).toHaveAttribute("data-open", "true");
  screen.getByRole("link", { name: "Plans" }).focus();
  await userEvent.keyboard("x");
  expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await userEvent.keyboard("{Escape}");
  expect(screen.getByRole("button", { name: "Open menu" })).toHaveFocus();
});

it("closes its menu when a place is chosen", async () => {
  render(<Frame {...bar} />);
  await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
  await userEvent.click(screen.getByRole("link", { name: "Plans" }));
  expect(screen.getByRole("navigation", { name: "Page" })).toHaveAttribute("data-open", "false");
});
