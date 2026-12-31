import { TwoPeople } from "@/features/story/scene/sectors/banking/two-people";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").sectors.banking.scene;

it("keeps asking and approving apart, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<TwoPeople words={words} />, [1, 3.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
