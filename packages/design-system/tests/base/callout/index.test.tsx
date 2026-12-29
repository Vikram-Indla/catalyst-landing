import { render, screen } from "@testing-library/react";

import { Callout } from "../../../src/base/callout";

it("says its remark", () => {
  render(<Callout>Depends on the hosting.</Callout>);
  expect(screen.getByText("Depends on the hosting.").tagName).toBe("P");
});
