import { render, screen } from "@testing-library/react";

import { StrategyMap } from "../../../src/base/product-window/strategy-map";
import { example } from "./example";

it("draws every card, and a line down to each one that hangs from another", () => {
  const { container } = render(<StrategyMap map={example.map} />);
  for (const { name } of example.map.cards) expect(screen.getByText(name)).toBeVisible();
  expect(container.querySelectorAll("[data-to='okr'] path")).toHaveLength(1);
  expect(container.querySelectorAll("[data-to='keyResult'] path")).toHaveLength(1);
  expect(screen.getByText("Theme to OKR")).toBeVisible();
});
