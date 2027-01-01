import { Desk } from "@/features/story/scene/hubs/ideas/desk";

import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.ideas.scene;

it("shows how often the question comes, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Desk words={words} />, [3, 0.4]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
