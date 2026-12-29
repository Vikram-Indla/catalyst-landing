import { render, screen } from "@testing-library/react";

import { NumberedSteps } from "../../../src/base/numbered-steps";

it("numbers what happens, in order", () => {
  render(<NumberedSteps items={["Read", "Agree"]} />);
  expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual([
    "1Read",
    "2Agree",
  ]);
});
