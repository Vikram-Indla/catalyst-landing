import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";

import { Button } from "../../../src/base/button";

it("takes a press", async () => {
  const onPress = vi.fn();
  render(
    <Button appearance="default" onPress={onPress}>
      Go
    </Button>,
  );
  await userEvent.click(screen.getByRole("button", { name: "Go" }));
  expect(onPress).toHaveBeenCalledOnce();
  expect(screen.getByRole("button")).toHaveAttribute("type", "button");
});

it("keeps its place but takes no press while it is busy", async () => {
  const onPress = vi.fn();
  render(
    <Button appearance="primary" isBusy onPress={onPress}>
      Sending
    </Button>,
  );
  await userEvent.click(screen.getByRole("button"));
  expect(onPress).not.toHaveBeenCalled();
  expect(screen.getByRole("button")).toHaveFocus();
  expect(screen.getByRole("button")).toHaveAttribute("aria-disabled", "true");
});
