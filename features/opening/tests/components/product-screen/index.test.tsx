import { screen } from "@testing-library/react";

import { ProductScreen } from "@/features/opening/components/product-screen";
import { show } from "@/shared/tests/fixtures/show";

it("opens the product on the Command Centre, with the goal on the map", () => {
  show(<ProductScreen />);
  const picture = screen.getByRole("img");
  expect(picture).toHaveTextContent("Command Centre");
  expect(picture).toHaveTextContent("Approve permits in 10 days");
  expect(picture).toHaveTextContent("Actual 17");
});

it("shows the same map in Arabic", () => {
  show(<ProductScreen />, "ar");
  expect(screen.getByRole("img")).toHaveTextContent("اعتماد الرخص خلال 10 أيام");
});
