import { render, screen } from "@testing-library/react";

import { MapOverview } from "../../../src/base/product-window/map-overview";
import { example } from "./example";

it("shows every card of the map in small", () => {
  const { container } = render(<MapOverview name="Map overview" cards={example.map.cards} />);
  expect(screen.getByText("Map overview")).toBeVisible();
  expect(container.querySelectorAll("g")).toHaveLength(example.map.cards.length);
});
