import { render, screen } from "@testing-library/react";

import { CommandCentre } from "../../../src/base/product-window/command-centre";
import { example } from "./example";

it("says where it is and opens on the first view", () => {
  render(<CommandCentre content={example} />);
  expect(screen.getByText("Strategy / Command Centre")).toBeVisible();
  expect(screen.getByText("Strategy Map")).toHaveAttribute("data-current", "true");
  expect(screen.getByText("Executive")).toHaveAttribute("data-current", "false");
  expect(screen.getByText("FY2027")).toBeVisible();
});
