import { render, screen } from "@testing-library/react";
import { createRef } from "react";

import { Outcome } from "../../../src/base/outcome";

it("says what happened and can take the focus", () => {
  const outcome = createRef<HTMLDivElement>();
  render(
    <Outcome ref={outcome} title="Done">
      We will reply.
    </Outcome>,
  );
  outcome.current?.focus();
  expect(screen.getByRole("status")).toHaveFocus();
  expect(screen.getByRole("heading", { name: "Done" })).toBeVisible();
});
