import { Calls } from "@/features/story/scene/sectors/telecom/calls";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").sectors.telecom.scene;

it("shows the complaints fall, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Calls words={words} />, [1, 4.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
