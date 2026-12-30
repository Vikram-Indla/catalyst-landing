import { WorkCard } from "@/features/story/scene/hubs/projects/work-card";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.projects.scene;

it("comes out of its story, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<WorkCard n={0} words={words} />, [0.2, 1.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
