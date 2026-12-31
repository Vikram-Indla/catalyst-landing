import { screen } from "@testing-library/react";

import { ProblemsSection } from "@/features/sectors/components/problems-section";
import { show } from "@/shared/tests/fixtures/show";

it("answers each problem and leads to the parts that solve it", () => {
  show(<ProblemsSection sector="telecom" />);
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(8);
  expect(screen.getAllByText("With Catalyst")).toHaveLength(8);
  expect(screen.getByRole("link", { name: "Incidents" })).toHaveAttribute(
    "href",
    "/en/features/incidents",
  );
  expect(screen.getAllByRole("link", { name: "STRATA" })[0]).toHaveAttribute("href", "/en");
});
