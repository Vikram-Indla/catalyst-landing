import { screen } from "@testing-library/react";

import { RequestForm } from "@/features/request-access/components/request-form";
import { show } from "@/shared/tests/fixtures/show";

it("is a form named by the section's title", () => {
  show(
    <>
      <h2 id="t">Ask</h2>
      <RequestForm labelledBy="t" />
    </>,
  );
  expect(screen.getByRole("form", { name: "Ask" })).toBeVisible();
});
