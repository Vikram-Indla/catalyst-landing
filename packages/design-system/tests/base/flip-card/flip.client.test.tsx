import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { Flip } from "../../../src/base/flip-card/flip.client";

it("turns over and back, takes the focus with it, and keeps the far side out of reach", async () => {
  render(
    <Flip
      side="start"
      isChosen={false}
      front="Price"
      back="Inside"
      labels={{ open: "Open", close: "Close" }}
    />,
  );
  const [open, close] = [screen.getByText("Open"), screen.getByText("Close")];
  const [front, back] = [open.parentElement, close.parentElement];
  expect([front?.hasAttribute("inert"), back?.hasAttribute("inert")]).toEqual([false, true]);
  await userEvent.click(open);
  expect([front?.hasAttribute("inert"), back?.hasAttribute("inert")]).toEqual([true, false]);
  expect(close).toHaveFocus();
  await userEvent.click(close);
  expect(open).toHaveFocus();
});
