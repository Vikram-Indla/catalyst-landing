import { Handover } from "@/features/story/scene/sectors/government/handover";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").sectors.government.scene;

it("keeps the decisions when the director changes, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Handover words={words} />, [1, 4.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
