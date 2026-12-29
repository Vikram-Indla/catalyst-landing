import { render, screen } from "@testing-library/react";

import { Section } from "../../../src/base/section";

it("is a region named by its own title", () => {
  render(
    <Section id="plans" labelledBy="t" isBand>
      <h2 id="t">Plans</h2>
    </Section>,
  );
  const region = screen.getByRole("region", { name: "Plans" });
  expect(region).toHaveAttribute("id", "plans");
  expect(region).toHaveAttribute("data-band", "true");
});
