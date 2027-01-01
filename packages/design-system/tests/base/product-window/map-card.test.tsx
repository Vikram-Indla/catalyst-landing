import { render, screen } from "@testing-library/react";

import { KindLabel, MapCard, StatusLine } from "../../../src/base/product-window/map-card";
import { cards } from "./example";

it("leads with the problem, under a small label that says what it is", () => {
  render(<MapCard card={cards.project} />);
  expect(screen.getByText("45 days late")).toBeVisible();
  expect(screen.getByText("Project card")).toHaveAttribute("data-kind", "project");
  expect(screen.getByText("Off track")).toHaveAttribute("data-status", "off");
});

it("has a sign for the label and for the status", () => {
  const { container } = render(
    <>
      <KindLabel card={cards.okr} />
      <StatusLine card={cards.okr} />
    </>,
  );
  expect(container.querySelectorAll("svg")).toHaveLength(2);
});
