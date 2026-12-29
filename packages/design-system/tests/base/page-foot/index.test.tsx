import { render, screen, within } from "@testing-library/react";

import { PageFoot } from "../../../src/base/page-foot";

it("groups the page's places and leads back up", () => {
  render(
    <PageFoot
      brand="Catalyst"
      tagline="One workspace"
      groups={[{ title: "Product", links: [{ href: "#plans", label: "Plans" }] }]}
      rights="All rights reserved"
      top={{ href: "#top", label: "Back to top" }}
    />,
  );
  const group = screen.getByRole("navigation", { name: "Product" });
  expect(within(group).getByRole("link", { name: "Plans" })).toHaveAttribute("href", "#plans");
  expect(screen.getByRole("link", { name: "Back to top" })).toHaveAttribute("href", "#top");
  expect(screen.getByRole("contentinfo")).toHaveTextContent("All rights reserved");
});
