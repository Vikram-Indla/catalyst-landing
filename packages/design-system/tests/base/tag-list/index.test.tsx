import { render, screen } from "@testing-library/react";

import { TagList } from "../../../src/base/tag-list";

it("is a named list of short names", () => {
  render(<TagList label="Types" items={["Epic", "Bug"]} />);
  expect(screen.getByRole("list", { name: "Types" })).toHaveTextContent("EpicBug");
});
