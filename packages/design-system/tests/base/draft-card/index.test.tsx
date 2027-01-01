import { render, screen } from "@testing-library/react";

import { DraftCard } from "../../../src/base/draft-card";

it("shows what was typed and what came back", () => {
  render(
    <DraftCard
      given={{ label: "Typed", text: "fix it" }}
      made={{ label: "Drafted", lines: ["One", "Two"] }}
      note="You decide."
    />,
  );
  expect(screen.getByText("fix it")).toBeVisible();
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
  expect(screen.getByText("You decide.")).toBeVisible();
});
