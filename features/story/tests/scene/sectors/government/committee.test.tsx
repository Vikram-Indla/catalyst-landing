import { Committee } from "@/features/story/scene/sectors/government/committee";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").sectors.government.scene;

it("gathers the yeses it needs, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Committee words={words} />, [1, 3.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
