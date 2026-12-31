import { Permits } from "@/features/story/scene/sectors/telecom/permits";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").sectors.telecom.scene;

it("makes one request of many letters, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Permits words={words} />, [1, 2.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
