import { render, screen } from "@testing-library/react";

import { Heading } from "../../../src/base/heading";

it("keeps its place in the outline apart from its look", () => {
  render(
    <Heading as="h2" size="display" id="title">
      Plans
    </Heading>,
  );
  const heading = screen.getByRole("heading", { level: 2, name: "Plans" });
  expect(heading).toHaveAttribute("data-size", "display");
  expect(heading).toHaveAttribute("id", "title");
});
