import { render, screen } from "@testing-library/react";

import { FlipCard } from "../../../src/base/flip-card";

it("stands in its place with both faces there", () => {
  render(
    <FlipCard
      side="end"
      isChosen
      front="Price"
      back="What is inside"
      labels={{ open: "Open", close: "Close" }}
    />,
  );
  expect(screen.getByText("Price")).toBeInTheDocument();
  expect(screen.getByText("What is inside")).toBeInTheDocument();
});
