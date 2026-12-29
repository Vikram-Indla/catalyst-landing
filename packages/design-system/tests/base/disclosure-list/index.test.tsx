import { render, screen } from "@testing-library/react";

import { DisclosureList } from "../../../src/base/disclosure-list";

it("opens with the first answer showing and the others closed", () => {
  render(
    <DisclosureList
      items={[
        { title: "One?", body: "Yes" },
        { title: "Two?", body: "No" },
      ]}
    />,
  );
  expect(screen.getByText("Yes")).toBeVisible();
  expect(screen.getByText("No")).not.toBeVisible();
});
