import { screen } from "@testing-library/react";

import { PageFooter } from "@/features/shell/components/page-footer";
import { show } from "@/shared/tests/fixtures/show";

it("ends the page with its places and the way back up", () => {
  show(<PageFooter locale="en" />);
  expect(screen.getByRole("contentinfo")).toHaveTextContent("© 2026 Catalyst");
  expect(screen.getByRole("navigation", { name: "Product" })).toBeVisible();
  expect(screen.getByRole("link", { name: "Back to top" })).toHaveAttribute("href", "#top");
});
