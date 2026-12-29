import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { SkipLink } from "../../../src/base/skip-link";

it("is the first stop of the keyboard", async () => {
  render(
    <>
      <SkipLink href="#main">Skip</SkipLink>
      <button type="button">Next</button>
    </>,
  );
  await userEvent.tab();
  expect(screen.getByRole("link", { name: "Skip" })).toHaveFocus();
  expect(screen.getByRole("link", { name: "Skip" })).toHaveAttribute("href", "#main");
});
