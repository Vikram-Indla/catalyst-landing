import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";

import { Form } from "@/features/request-access/components/request-form/form.client";
import type { Sender } from "@/features/request-access/logic/adapter";
import { messagesFor } from "@/shared/i18n/messages";

const { "request-access": words } = messagesFor("en");

const press = () => userEvent.click(screen.getByRole("button", { name: "Send request" }));

async function fillIn(): Promise<void> {
  await userEvent.click(screen.getByRole("radio", { name: /Myself/ }));
  await userEvent.type(screen.getByRole("textbox", { name: "Full name" }), "Sara Ali");
  await userEvent.type(screen.getByRole("textbox", { name: "Email" }), "sara@example.sa");
}

it("goes to the first problem and explains each one", async () => {
  render(<Form words={words} labelledBy="t" />);
  await press();
  expect(screen.getByRole("radio", { name: /An organisation/ })).toHaveFocus();
  expect(screen.getByRole("alert")).toHaveTextContent("Check the marked fields");
  expect(screen.getByRole("textbox", { name: "Work email" })).toHaveAccessibleDescription(
    "Enter an email address.",
  );
});

it("never says a request was sent while it is not connected", async () => {
  render(<Form words={words} labelledBy="t" />);
  await fillIn();
  await press();
  expect(await screen.findByRole("status")).toHaveTextContent("nothing was sent");
  expect(screen.getByRole("status")).toHaveFocus();
  expect(screen.queryByText("Request sent")).toBeNull();
  expect(screen.getByRole("textbox", { name: "Full name" })).toHaveValue("Sara Ali");
});

it("thanks the visitor once it is really sent, and can start again", async () => {
  const send = vi.fn<Sender>(() => Promise.resolve("sent"));
  render(<Form words={words} labelledBy="t" send={send} />);
  await fillIn();
  await press();
  expect(await screen.findByRole("status")).toHaveTextContent(
    "We will reply to this address: sara@example.sa",
  );
  expect(send).toHaveBeenCalledWith({
    kind: "individual",
    name: "Sara Ali",
    email: "sara@example.sa",
  });
  await userEvent.click(screen.getByRole("button", { name: "Send another request" }));
  expect(screen.getByRole("textbox", { name: "Organisation name" })).toHaveValue("");
});
