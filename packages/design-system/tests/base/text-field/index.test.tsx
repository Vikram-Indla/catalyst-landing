import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";

import { TextField } from "../../../src/base/text-field";

const field = { name: "email", label: "Email", placeholder: "you@", autoComplete: "email" };

it("hands over what is typed", async () => {
  const onChange = vi.fn();
  render(<TextField {...field} type="text" value="" onChange={onChange} />);
  await userEvent.type(screen.getByRole("textbox", { name: "Email" }), "a");
  expect(onChange).toHaveBeenCalledWith("a");
  expect(screen.getByRole("textbox")).toBeRequired();
});

it("reads an address from left to right in both languages", () => {
  render(<TextField {...field} type="email" value="" onChange={vi.fn()} />);
  expect(screen.getByRole("textbox")).toHaveAttribute("dir", "ltr");
});

it("reads its error out, and stays readable while the form is sent", async () => {
  const onChange = vi.fn();
  render(
    <TextField
      {...field}
      type="email"
      value="x"
      error="Not valid"
      isReadOnly
      onChange={onChange}
    />,
  );
  const input = screen.getByRole("textbox");
  expect(input).toBeInvalid();
  expect(input).toHaveAccessibleDescription("Not valid");
  await userEvent.type(input, "y");
  expect(onChange).not.toHaveBeenCalled();
  expect(input).toHaveFocus();
});
