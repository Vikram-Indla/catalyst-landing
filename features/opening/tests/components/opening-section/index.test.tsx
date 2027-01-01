import { screen } from "@testing-library/react";

import { OpeningSection } from "@/features/opening/components/opening-section";
import { show } from "@/shared/tests/fixtures/show";

it("says what Catalyst is and offers one main step", () => {
  show(<OpeningSection />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Every goal, with");
  expect(screen.getByRole("link", { name: "Request access" })).toHaveAttribute("href", "#request");
  expect(screen.getByRole("link", { name: "See how three of them end" })).toHaveAttribute(
    "href",
    "#story",
  );
});
