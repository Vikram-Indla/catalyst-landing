import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { OpenPanel } from "../../../src/base/product-window/open-panel";

it("holds its words and closes by its button", async () => {
  const onClose = vi.fn();
  render(
    <OpenPanel close="Close" onClose={onClose}>
      What is behind it
    </OpenPanel>,
  );
  expect(screen.getByText("What is behind it")).toBeVisible();
  await userEvent.click(screen.getByRole("button", { name: "Close" }));
  expect(onClose).toHaveBeenCalledOnce();
});
