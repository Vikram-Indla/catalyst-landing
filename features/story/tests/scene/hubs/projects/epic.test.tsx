import { Epic } from "@/features/story/scene/hubs/projects/epic";
import { messagesFor } from "@/shared/i18n/messages";

import { play } from "../../play";

const words = messagesFor("en").hubs.projects.scene;

it("is one card with its name and its goal", async () => {
  const { written } = await play(<Epic words={words} />);
  expect(written()).toEqual(expect.arrayContaining([words.name, words.epic, words.goal]));
});
