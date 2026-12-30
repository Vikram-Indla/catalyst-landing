import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";

import { Menu } from "../../../src/base/top-bar/menu.client";

const look = { icon: "flask", tone: "teal", isHere: false } as const;
const places = [{ ...look, href: "#tests", name: "Tests", line: "Know what works" }];

function open() {
  const onPick = vi.fn();
  render(
    <>
      <Menu label="Features" places={places} onPick={onPick} />
      <button type="button">Elsewhere</button>
    </>,
  );
  return { onPick, button: screen.getByRole("button", { name: "Features" }) };
}

it("opens while a mouse is over it, and a finger passing over does nothing", () => {
  const { button } = open();
  const group = button.parentElement ?? button;
  const pass = (kind: string, pointerType: string) =>
    fireEvent(group, new PointerEvent(kind, { pointerType }));
  pass("pointerenter", "touch");
  expect(button).toHaveAttribute("aria-expanded", "false");
  pass("pointerenter", "mouse");
  expect(button).toHaveAttribute("aria-expanded", "true");
  pass("pointerleave", "mouse");
  expect(button).toHaveAttribute("aria-expanded", "false");
});

it("opens and closes with the keyboard, and closes when the focus leaves", async () => {
  const { button } = open();
  button.focus();
  await userEvent.keyboard("{Enter}");
  expect(button).toHaveAttribute("aria-expanded", "true");
  await userEvent.keyboard("{Enter}");
  expect(button).toHaveAttribute("aria-expanded", "false");
  await userEvent.keyboard("{Enter}");
  await userEvent.tab();
  expect(screen.getByRole("link", { name: /Tests/ })).toHaveFocus();
  expect(button).toHaveAttribute("aria-expanded", "true");
  await userEvent.tab();
  expect(button).toHaveAttribute("aria-expanded", "false");
});

it("closes when a page is chosen or something else is pressed", async () => {
  const { button, onPick } = open();
  button.focus();
  await userEvent.keyboard("{Enter}");
  fireEvent.click(screen.getByRole("link", { name: /Tests/ }));
  expect(onPick).toHaveBeenCalledOnce();
  expect(button).toHaveAttribute("aria-expanded", "false");
  await userEvent.keyboard("{Enter}");
  fireEvent.pointerDown(screen.getByRole("button", { name: "Elsewhere" }));
  expect(button).toHaveAttribute("aria-expanded", "false");
});
