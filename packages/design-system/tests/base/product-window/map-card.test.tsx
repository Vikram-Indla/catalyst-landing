import { render, screen } from "@testing-library/react";

import { MapCard } from "../../../src/base/product-window/map-card";
import { cards } from "./example";

it("says what a theme is, who owns it and what it asks for", () => {
  const { container } = render(<MapCard card={cards.theme} />);
  expect(screen.getByText("Faster services")).toBeVisible();
  expect(screen.getByText("Activated").parentElement).toHaveTextContent("ActivatedSara");
  expect(screen.getByText("At risk")).toHaveAttribute("data-status", "risk");
  expect(screen.getByText("Review 1 OKR")).toHaveAttribute("data-calm", "false");
  const parts = [...container.querySelectorAll(".part")];
  expect(parts.map((part) => part.getAttribute("x"))).toEqual(["0", "50"]);
});

it("shows a key result with its expected value and no owner", () => {
  render(<MapCard card={cards.keyResult} />);
  expect(screen.getByText("Expected by May 31: 19")).toBeVisible();
  expect(screen.queryByText("Activated")).toBeNull();
  expect(screen.getByText("Nothing needs you")).toHaveAttribute("data-calm", "true");
});
