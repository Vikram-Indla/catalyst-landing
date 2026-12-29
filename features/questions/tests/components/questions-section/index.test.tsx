import { screen } from "@testing-library/react";

import { QuestionsSection } from "@/features/questions/components/questions-section";
import { show } from "@/shared/tests/fixtures/show";

it("answers the first question at once", () => {
  show(<QuestionsSection />);
  expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Good questions,");
  expect(screen.getByText(/Catalyst is a work management product/)).toBeVisible();
});
