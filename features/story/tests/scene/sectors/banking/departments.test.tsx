import { Departments } from "@/features/story/scene/sectors/banking/departments";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").sectors.banking.scene;

it("gives the tasks their owners, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Departments words={words} />, [3, 1.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
