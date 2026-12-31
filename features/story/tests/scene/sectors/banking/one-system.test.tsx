import { OneSystem } from "@/features/story/scene/sectors/banking/one-system";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").sectors.banking.scene;

it("makes one release of three changes, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<OneSystem words={words} />, [1, 2.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
