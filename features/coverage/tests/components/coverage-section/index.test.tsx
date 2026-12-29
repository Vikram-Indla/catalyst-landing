import { screen } from "@testing-library/react";

import { CoverageSection } from "@/features/coverage/components/coverage-section";
import { show } from "@/shared/tests/fixtures/show";

it("names every kind of work item", () => {
  show(<CoverageSection />);
  const types = screen.getByRole("list", { name: "Work item types" });
  for (const type of ["Epic", "Story", "Subtask", "Bug", "Incident"])
    expect(types).toHaveTextContent(type);
  expect(types.querySelectorAll("svg")).toHaveLength(9);
});
