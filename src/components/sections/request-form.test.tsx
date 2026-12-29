import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { en } from "@/content/en";

import { RequestForm } from "./request-form";

const words = en.request;

const fill = async (kind: "organisation" | "individual", name: string, email: string) => {
  const user = userEvent.setup();
  await user.click(screen.getByRole("radio", { name: new RegExp(words.kinds[kind].name) }));
  const fields = kind === "individual" ? [words.fields.individualName, words.fields.individualEmail] : [words.fields.organisationName, words.fields.organisationEmail];
  if (name) await user.type(screen.getByRole("textbox", { name: new RegExp(fields[0]!.label) }), name);
  if (email) await user.type(screen.getByRole("textbox", { name: new RegExp(fields[1]!.label) }), email);
  await user.click(screen.getByRole("button", { name: words.submit }));
};

describe("RequestForm", () => {
  it("gives every field a placeholder and changes the labels with the kind chosen", async () => {
    render(<RequestForm words={words} />);
    expect(screen.getByPlaceholderText(words.fields.organisationName.placeholder)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(words.fields.organisationEmail.placeholder)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("radio", { name: new RegExp(words.kinds.individual.name) }));
    expect(screen.getByPlaceholderText(words.fields.individualName.placeholder)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(words.fields.individualEmail.placeholder)).toBeInTheDocument();
  });

  it("shows each problem and moves to the first one when sent empty", async () => {
    const sender = vi.fn();
    render(<RequestForm words={words} sender={sender} />);
    await userEvent.click(screen.getByRole("button", { name: words.submit }));
    expect(screen.getByText(words.errors.kind)).toBeInTheDocument();
    expect(screen.getByText(words.errors.emailMissing)).toBeInTheDocument();
    expect(screen.getByText(words.errors.summary)).toBeInTheDocument();
    expect(screen.getAllByRole("radio")[0]).toHaveFocus();
    expect(sender).not.toHaveBeenCalled();
  });

  it("marks a bad email as invalid and does not send", async () => {
    const sender = vi.fn();
    render(<RequestForm words={words} sender={sender} />);
    await fill("individual", "Sara Ali", "sara@");
    const email = screen.getByRole("textbox", { name: new RegExp(words.fields.individualEmail.label) });
    expect(email).toHaveAttribute("aria-invalid", "true");
    expect(email).toHaveAccessibleDescription(words.errors.emailInvalid);
    expect(sender).not.toHaveBeenCalled();
  });

  it("does not claim the request was sent while the form is not connected", async () => {
    render(<RequestForm words={words} />);
    await fill("organisation", "Northwind Authority", "lead@northwind.gov.sa");
    expect(await screen.findByText(words.notConnected.title)).toBeInTheDocument();
    expect(screen.queryByText(words.success.title)).not.toBeInTheDocument();
  });

  it("confirms with the name and email once a connected sender accepts it", async () => {
    const sender = vi.fn().mockResolvedValue({ status: "sent" });
    render(<RequestForm words={words} sender={sender} />);
    await fill("organisation", "Northwind Authority", "lead@northwind.gov.sa");
    expect(await screen.findByText(words.success.title)).toBeInTheDocument();
    expect(screen.getByText(/Northwind Authority.*lead@northwind\.gov\.sa/)).toBeInTheDocument();
    expect(sender).toHaveBeenCalledWith({ kind: "organisation", name: "Northwind Authority", email: "lead@northwind.gov.sa" });
  });

  it("keeps what was typed and says so when sending fails", async () => {
    const sender = vi.fn().mockResolvedValue({ status: "failed" });
    render(<RequestForm words={words} sender={sender} />);
    await fill("individual", "Sara Ali", "sara@example.sa");
    expect(await screen.findByText(words.failed.title)).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: new RegExp(words.fields.individualName.label) })).toHaveValue("Sara Ali");
  });
});
