import { Offices } from "@/features/story/scene/hubs/projects/offices";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.projects.scene;

it("shows who got the law, until the work begins", async () => {
  const [away, shown] = await seenAt(<Offices words={words} />, [1.68, 0.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
