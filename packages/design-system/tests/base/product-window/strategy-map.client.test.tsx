import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { StrategyMap } from "../../../src/base/product-window/strategy-map.client";
import { cards } from "./example";

function show() {
  const { container } = render(
    <StrategyMap
      label="Cards"
      start="okr"
      close="Close"
      cards={Object.values(cards).map((card) => ({
        ...card,
        face: card.name,
        panel: `About: ${card.name}`,
      }))}
    />,
  );
  const spot = (name: string) => screen.getByRole("radio", { name }).closest("label");
  const lit = () => container.querySelectorAll("path[data-lit='true']").length;
  return { spot, lit };
}

it("shows the map alone until a card is chosen, and again once its panel is closed", async () => {
  show();
  expect(screen.getByRole("radiogroup", { name: "Cards" })).toBeVisible();
  expect(screen.queryByText(/^About/)).toBeNull();
  await userEvent.click(screen.getByRole("radio", { name: "45 days late" }));
  expect(screen.getByText("About: 45 days late")).toBeVisible();
  await userEvent.click(screen.getByRole("button", { name: "Close" }));
  expect(screen.queryByText(/^About/)).toBeNull();
  expect(screen.getByRole("radio", { name: "45 days late" })).toHaveFocus();
});

it("closes its panel with the Escape key", async () => {
  show();
  await userEvent.click(screen.getByRole("radio", { name: "People wait" }));
  await userEvent.keyboard("a");
  expect(screen.getByText("About: People wait")).toBeVisible();
  await userEvent.keyboard("{Escape}");
  expect(screen.queryByText(/^About/)).toBeNull();
});

it("lights the line of the card under the mouse and steps the others back", () => {
  const { spot, lit } = show();
  expect(lit()).toBe(1);
  fireEvent.pointerEnter(spot("People wait") ?? document.body);
  expect(lit()).toBe(2);
  fireEvent.pointerEnter(spot("45 days late") ?? document.body);
  expect(spot("Answer in 10 days")).toHaveAttribute("data-dim", "true");
  expect(spot("People wait")).toHaveAttribute("data-dim", "false");
  fireEvent.pointerLeave(spot("45 days late") ?? document.body);
  expect(spot("Answer in 10 days")).toHaveAttribute("data-dim", "false");
});
