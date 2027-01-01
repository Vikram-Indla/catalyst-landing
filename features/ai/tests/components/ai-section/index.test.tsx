import { screen } from "@testing-library/react";

import { AiSection } from "@/features/ai/components/ai-section";
import { show } from "@/shared/tests/fixtures/show";

it("says what AI does in one hub, with an example", () => {
  show(<AiSection hub="tests" />);
  expect(screen.getByRole("region", { name: "What AI does in Tests" })).toBeVisible();
  expect(screen.getByText("“A transfer must never be sent twice”")).toBeVisible();
  expect(screen.getByText("Lose the connection halfway")).toBeVisible();
});

it("covers the hubs together on the home page, and claims nothing for STRATA", () => {
  show(<AiSection />);
  const region = screen.getByRole("region", { name: "AI writes the first draft. You decide." });
  expect(region).not.toHaveTextContent("STRATA");
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(6);
});
