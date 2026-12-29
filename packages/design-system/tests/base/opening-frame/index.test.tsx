import { render, screen } from "@testing-library/react";

import { OpeningFrame } from "../../../src/base/opening-frame";

it("puts the headline first, then its words, then the product", () => {
  render(
    <OpeningFrame id="top" labelledBy="t" title={<h1 id="t">Title</h1>} aside="Aside">
      Product
    </OpeningFrame>,
  );
  expect(screen.getByRole("region", { name: "Title" })).toHaveTextContent("TitleAsideProduct");
});
