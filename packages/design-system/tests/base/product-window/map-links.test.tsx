import { render } from "@testing-library/react";

import { MapLinks } from "../../../src/base/product-window/map-links";
import { cards } from "./example";

it("draws a line to every card that hangs from another, the lit ones last and on top", () => {
  const places = [cards.theme, cards.okr, cards.project];
  const { container } = render(<MapLinks places={places} lit={new Set(["theme", "okr"])} />);
  expect(container.querySelectorAll("svg")).toHaveLength(1);
  const lines = [...container.querySelectorAll("path")];
  expect(lines.map((line) => line.getAttribute("data-lit"))).toEqual(["false", "true"]);
});
