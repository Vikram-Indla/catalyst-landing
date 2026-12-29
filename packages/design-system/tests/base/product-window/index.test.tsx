import { render, screen } from "@testing-library/react";

import { ProductWindow } from "../../../src/base/product-window";
import { example } from "./example";

it("is one picture to a screen reader, with the whole screen inside", () => {
  render(<ProductWindow content={example} dir="ltr" />);
  const picture = screen.getByRole("img", { name: "The product" });
  expect(picture).toHaveTextContent("Approve permits");
  for (const part of picture.children) expect(part).toHaveAttribute("aria-hidden", "true");
});
