import { screen } from "@testing-library/react";

import { InsideSection } from "@/features/hubs/components/inside-section";
import { show } from "@/shared/tests/fixtures/show";

it("lists what a hub holds in six points", () => {
  show(<InsideSection hub="tests" />);
  expect(screen.getByRole("region", { name: "What you get in Tests" })).toBeVisible();
  expect(screen.getAllByRole("listitem")).toHaveLength(6);
});
