import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";

import { Story } from "@/features/story/components/story-section/story.client";
import { story } from "@/features/story/logic/state";
import { messagesFor } from "@/shared/i18n/messages";
import { matchOnly } from "@/shared/tests/fixtures/show";

it("leads to a chapter from its mark", async () => {
  const scroll = vi.spyOn(window, "scrollTo");
  render(<Story label="How it works" words={messagesFor("en")} isRtl={false} />);
  const rail = screen.getByRole("navigation", { name: "How it works" });
  await userEvent.click(within(rail).getByRole("button", { name: "Value Management" }));
  expect(scroll).toHaveBeenCalledOnce();
  scroll.mockRestore();
});

it("stands still for a visitor who asks for less motion", () => {
  const media = matchOnly("reduced-motion");
  render(<Story label="كيف يعمل" words={messagesFor("ar")} isRtl />);
  expect(story.isStill).toBe(true);
  expect(screen.getAllByText("ستراتا: إدارة الاستراتيجية")).not.toHaveLength(0);
  media.restore();
});
