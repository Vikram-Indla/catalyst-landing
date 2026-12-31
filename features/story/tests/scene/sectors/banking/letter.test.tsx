import { Letter } from "@/features/story/scene/sectors/banking/letter";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").sectors.banking.scene;

it("starts the clock with the rule, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Letter words={words} />, [2, 0.4]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
