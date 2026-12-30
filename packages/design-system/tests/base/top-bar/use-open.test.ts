import { act, renderHook } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { useOpen } from "../../../src/base/top-bar/use-open";

it("closes with Escape and no other key, and gives the focus back", async () => {
  const button = document.body.appendChild(document.createElement("button"));
  const { result } = renderHook(useOpen);
  result.current.button.current = button;
  act(() => {
    result.current.setOpen(true);
  });
  await userEvent.keyboard("x");
  expect(result.current.isOpen).toBe(true);
  await userEvent.keyboard("{Escape}");
  expect(result.current.isOpen).toBe(false);
  expect(button).toHaveFocus();
  button.remove();
});
