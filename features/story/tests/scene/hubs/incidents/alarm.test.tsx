import { Alarm } from "@/features/story/scene/hubs/incidents/alarm";
import { messagesFor } from "@/shared/i18n/messages";

import { play } from "../../play";

const words = messagesFor("en").hubs.incidents.scene;

it("is critical at first and resolved in the end", async () => {
  const { written } = await play(<Alarm words={words} />);
  expect(written()).toEqual(expect.arrayContaining([words.name, words.critical, words.resolved]));
});
