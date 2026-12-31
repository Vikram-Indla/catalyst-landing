import { Trail } from "@/features/story/scene/sectors/banking/trail";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").sectors.banking.scene;

it("follows one line to the day it went live, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Trail words={words} />, [1, 4.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
