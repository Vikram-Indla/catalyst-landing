import { Gates } from "@/features/story/scene/hubs/releases/gates";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.releases.scene;

it("lets the release through three gates, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Gates words={words} />, [2.5, 1.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
