import { screen } from "@testing-library/react";

import { StorySection } from "@/features/story/components/story-section";
import { show } from "@/shared/tests/fixtures/show";

it("holds the whole story as text, also without the scene", () => {
  show(<StorySection />);
  expect(screen.getByRole("region", { name: "How it works" })).toBeVisible();
  expect(screen.getByText("You promised a licence in 10 days. It takes 30.")).toBeInTheDocument();
  expect(screen.getByText("A licence now takes 10 days.")).toBeInTheDocument();
});
