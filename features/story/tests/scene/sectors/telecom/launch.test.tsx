import { Launch } from "@/features/story/scene/sectors/telecom/launch";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").sectors.telecom.scene;

it("moves the launch behind the sites, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Launch words={words} />, [1, 3.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
