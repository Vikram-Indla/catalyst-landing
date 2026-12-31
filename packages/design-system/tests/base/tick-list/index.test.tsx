import { render, screen } from "@testing-library/react";

import { TickList } from "../../../src/base/tick-list";

it("ticks each line", () => {
  const { container } = render(<TickList label="Includes" items={["Boards", "Tests"]} />);
  expect(screen.getByRole("list", { name: "Includes" })).toHaveTextContent("BoardsTests");
  expect(container.querySelectorAll("svg")).toHaveLength(2);
});

it("can mark what goes wrong instead", () => {
  render(<TickList mark="worry" items={["Reports are late"]} />);
  expect(screen.getByRole("list")).toHaveAttribute("data-mark", "worry");
});
