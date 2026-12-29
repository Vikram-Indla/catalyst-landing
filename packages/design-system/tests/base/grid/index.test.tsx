import { render, screen } from "@testing-library/react";

import { Grid } from "../../../src/base/grid";

it("is a list of its items", () => {
  render(
    <Grid
      columns={3}
      items={[
        { id: "a", content: "A" },
        { id: "b", content: "B" },
      ]}
    />,
  );
  expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual(["A", "B"]);
  expect(screen.getByRole("list")).toHaveAttribute("data-columns", "3");
});
