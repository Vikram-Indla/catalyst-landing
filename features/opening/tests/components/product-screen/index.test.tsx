import { screen } from "@testing-library/react";

import { ProductScreen } from "@/features/opening/components/product-screen";
import { show } from "@/shared/tests/fixtures/show";

it("opens the product on the goal, with its first, latest and target figure", () => {
  const { container } = show(<ProductScreen locale="en" />);
  expect(screen.getByRole("img")).toHaveTextContent("Approve permits in 10 days");
  const figures = [...container.querySelectorAll(".figure .value")];
  expect(figures.map((figure) => figure.textContent)).toEqual(["30", "17", "10"]);
  expect(screen.getByText("PRM-6")).toBeInTheDocument();
});

it("shows the same goal in Arabic", () => {
  show(<ProductScreen locale="ar" />, "ar");
  expect(screen.getByRole("img")).toHaveTextContent("اعتماد الرخص خلال 10 أيام");
});
