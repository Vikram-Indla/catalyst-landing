import { screen } from "@testing-library/react";

import { SecuritySection } from "@/features/security/components/security-section";
import { show } from "@/shared/tests/fixtures/show";

it("makes six points and leaves hosting open", () => {
  show(<SecuritySection />);
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(6);
  expect(screen.getByText(/depend on how Catalyst is deployed/)).toBeVisible();
});
