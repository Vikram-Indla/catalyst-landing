import { render, screen } from "@testing-library/react";

import { Landmark } from "../../../src/base/landmark";

it("is the page's main part and can take the focus", () => {
  render(<Landmark id="main">Words</Landmark>);
  screen.getByRole("main").focus();
  expect(screen.getByRole("main")).toHaveFocus();
});
