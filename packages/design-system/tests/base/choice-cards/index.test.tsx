import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { vi } from "vitest";

import { ChoiceCards } from "../../../src/base/choice-cards";

const choices = [
  { value: "team", icon: "office-building", name: "A team", hint: "Many people" },
  { value: "me", icon: "person", name: "Myself", hint: "One person" },
] as const;

it("chooses by mouse and by keyboard", async () => {
  const onChoose = vi.fn();
  render(
    <ChoiceCards name="who" label="Who" choices={choices} value={undefined} onChoose={onChoose} />,
  );
  await userEvent.click(screen.getByRole("radio", { name: /Myself/ }));
  expect(onChoose).toHaveBeenLastCalledWith("me");
  screen.getByRole("radio", { name: /A team/ }).focus();
  await userEvent.keyboard(" ");
  expect(onChoose).toHaveBeenLastCalledWith("team");
});

it("marks the chosen card and gives its ref to the first", () => {
  const first = createRef<HTMLInputElement>();
  render(
    <ChoiceCards
      ref={first}
      name="who"
      label="Who"
      choices={choices}
      value="me"
      onChoose={vi.fn()}
    />,
  );
  expect(screen.getByRole("radio", { name: /Myself/ })).toBeChecked();
  expect(first.current).toBe(screen.getByRole("radio", { name: /A team/ }));
});

it("reads its error out with the group, and stands still while the form is sent", () => {
  render(
    <ChoiceCards
      name="who"
      label="Who"
      choices={choices}
      value={undefined}
      error="Choose one"
      isReadOnly
      onChoose={vi.fn()}
    />,
  );
  expect(screen.getByRole("group")).toHaveAccessibleDescription("Choose one");
  expect(screen.getByRole("radio", { name: /Myself/ })).toBeDisabled();
});
