import { render, screen, within } from "@testing-library/react";

import { ProductWindow } from "../../../src/base/product-window";
import { example } from "./example";

it("is one named object with its map inside, ready to use", () => {
  render(<ProductWindow content={example} />);
  const product = screen.getByRole("group", { name: "The product" });
  expect(within(product).getAllByRole("radio")).toHaveLength(example.map.cards.length);
  expect(product).toHaveTextContent("Command Centre");
});
