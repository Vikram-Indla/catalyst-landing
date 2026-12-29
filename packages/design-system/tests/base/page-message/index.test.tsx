import { render, screen } from "@testing-library/react";

import { PageMessage } from "../../../src/base/page-message";

it("says one thing, with what to do about it", () => {
  render(
    <PageMessage title="Not here" body="The address may be old.">
      Go home
    </PageMessage>,
  );
  expect(screen.getByRole("heading", { level: 1, name: "Not here" })).toBeVisible();
  expect(screen.getByText("The address may be old.")).toBeVisible();
  expect(screen.queryByRole("status")).toBeNull();
});

it("is a status while the page is on its way", () => {
  render(<PageMessage title="Loading" isBusy />);
  expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");
});
