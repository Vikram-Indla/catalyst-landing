import { Lanes } from "@/features/story/scene/hubs/projects/lanes";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.projects.scene;

it("stands the work in lanes, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Lanes words={words} />, [0.5, 2.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
