import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";

import { FormPanel } from "../../../src/base/form-panel";

it("hands over a submit without leaving the page", () => {
  const onSubmit = vi.fn();
  render(
    <>
      <h2 id="t">Ask</h2>
      <FormPanel labelledBy="t" isBusy onSubmit={onSubmit}>
        Fields
      </FormPanel>
    </>,
  );
  const form = screen.getByRole("form", { name: "Ask" });
  expect(fireEvent.submit(form)).toBe(false);
  expect(onSubmit).toHaveBeenCalledOnce();
  expect(form).toHaveAttribute("aria-busy", "true");
});
