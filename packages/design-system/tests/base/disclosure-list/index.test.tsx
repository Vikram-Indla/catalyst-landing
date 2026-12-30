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
  const names = screen.getAllByRole("group").map((item) => item.getAttribute("name"));
  expect(names[0]).toBeTruthy();
  expect(new Set(names).size).toBe(1);
});
