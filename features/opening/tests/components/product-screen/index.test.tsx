import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { ProductScreen } from "@/features/opening/components/product-screen";
import { show } from "@/shared/tests/fixtures/show";

it("opens the product on its map, and a card on what is behind it", async () => {
  show(<ProductScreen />);
  expect(screen.queryByText("days late")).toBeNull();
  await userEvent.click(screen.getByRole("radio", { name: /^Project card ?Landing permit is 45/ }));
  expect(screen.getByText("Connected to").parentElement).toHaveTextContent("Shore landing");
});

it("shows the same map in Arabic, with Arabic figures", () => {
  show(<ProductScreen />, "ar");
  expect(screen.getByText("تصريح الإنزال متأخر ٤٥ يوماً")).toBeVisible();
});
