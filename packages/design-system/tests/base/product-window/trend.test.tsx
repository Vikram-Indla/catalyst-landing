import { render, screen } from "@testing-library/react";

import { Trend } from "../../../src/base/product-window/trend";
import { example } from "./example";

it("writes the first, the latest and the target figure, and every month", () => {
  const { container } = render(<Trend trend={example.trend} dir="ltr" />);
  for (const text of ["30", "17", "10", "Jan", "Feb", "Mar"])
    expect(screen.getByText(text)).toBeInTheDocument();
  expect(container.querySelectorAll(".dot")).toHaveLength(2);
});

it("draws the months even before there is a figure", () => {
  render(<Trend trend={{ ...example.trend, actual: [] }} dir="rtl" />);
  expect(screen.getByText("Jan")).toBeInTheDocument();
  expect(screen.queryByText("30")).toBeNull();
});
