import { screen } from "@testing-library/react";

import { StorySection } from "@/features/story/components/story-section";
import { show } from "@/shared/tests/fixtures/show";

it("holds the whole story as text, also without the scene", () => {
  show(<StorySection />);
  expect(screen.getByRole("region", { name: "How it works" })).toBeVisible();
  expect(screen.getByText("The strategy is spread over eight files.")).toBeInTheDocument();
  expect(screen.getByText("30 days became 10.")).toBeInTheDocument();
});
