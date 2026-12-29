import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";

import { IconButton } from "../../../src/base/icon-button";

it("has a name although it is only a picture, and says what it opens", async () => {
  const onPress = vi.fn();
  render(
    <IconButton
      icon="menu"
      label="Open menu"
      controls="nav"
      isExpanded={false}
      onPress={onPress}
    />,
  );
  const button = screen.getByRole("button", { name: "Open menu", expanded: false });
  expect(button).toHaveAttribute("aria-controls", "nav");
  await userEvent.click(button);
  expect(onPress).toHaveBeenCalledOnce();
});
