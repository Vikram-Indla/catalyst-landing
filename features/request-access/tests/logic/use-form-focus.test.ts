import { render, screen } from "@testing-library/react";
import { createElement } from "react";

import { useFormFocus } from "@/features/request-access/logic/use-form-focus";
import type { FormState } from "@/features/request-access/logic/use-request-form";

function Fields({ goTo }: Pick<FormState, "goTo">) {
  const { name, email } = useFormFocus({ goTo });
  return [
    createElement("input", { key: "name", ref: name, "aria-label": "Name" }),
    createElement("input", { key: "email", ref: email, "aria-label": "Email" }),
  ];
}

it("goes where it is sent, and again when sent there twice", () => {
  const { rerender } = render(createElement(Fields, { goTo: undefined }));
  expect(document.body).toHaveFocus();
  rerender(createElement(Fields, { goTo: { place: "email" } }));
  expect(screen.getByLabelText("Email")).toHaveFocus();
  screen.getByLabelText("Name").focus();
  rerender(createElement(Fields, { goTo: { place: "email" } }));
  expect(screen.getByLabelText("Email")).toHaveFocus();
});
