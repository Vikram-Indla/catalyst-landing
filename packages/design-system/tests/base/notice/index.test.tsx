import { render, screen } from "@testing-library/react";
import { createRef } from "react";

import { Notice } from "../../../src/base/notice";

it("is an alert for a failure", () => {
  render(
    <Notice tone="danger" title="Not sent.">
      Try again.
    </Notice>,
  );
  expect(screen.getByRole("alert")).toHaveTextContent("Not sent.Try again.");
});

it("is a status for a remark, and can take the focus", () => {
  const notice = createRef<HTMLDivElement>();
  render(
    <Notice ref={notice} tone="warning">
      Not connected.
    </Notice>,
  );
  notice.current?.focus();
  expect(screen.getByRole("status")).toHaveFocus();
});
