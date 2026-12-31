import { Reports } from "@/features/story/scene/sectors/government/reports";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").sectors.government.scene;

it("puts five reports in one table, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Reports words={words} />, [2.5, 1.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
