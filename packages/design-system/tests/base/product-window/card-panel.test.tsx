import { render, screen } from "@testing-library/react";

import { CardPanel } from "../../../src/base/product-window/card-panel";
import { cards } from "./example";

it("says the figure, what it means and what it is connected to", () => {
  render(<CardPanel card={cards.theme} behind="Connected to" />);
  expect(screen.getByText("17").parentElement).toHaveTextContent("17 days today");
  expect(screen.getByText("It was 30")).toBeVisible();
  expect(screen.getByRole("listitem")).toHaveTextContent("Online formDone");
});
