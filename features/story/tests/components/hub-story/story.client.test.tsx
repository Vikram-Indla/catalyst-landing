import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";

import { Story } from "@/features/story/components/hub-story/story.client";
import { messagesFor } from "@/shared/i18n/messages";

it("leads to a step from its mark", async () => {
  const scroll = vi.spyOn(window, "scrollTo");
  const { hubs } = messagesFor("en");
  render(
    <Story
      hub="tests"
      label="Tests"
      hint="Scroll down"
      told={hubs.tests}
      words={hubs.tests.scene}
      isRtl={false}
    />,
  );
  await userEvent.click(screen.getByRole("button", { name: hubs.tests.marks[3] ?? "" }));
  expect(scroll).toHaveBeenCalledOnce();
  scroll.mockRestore();
});
