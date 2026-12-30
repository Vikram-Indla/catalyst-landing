import { CaseStep } from "@/features/story/scene/hubs/checks/case-step";

import { seenAt } from "../../play";

it("shows one step of a check, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<CaseStep n={0} text="Open the page" />, [0.5, 1.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
