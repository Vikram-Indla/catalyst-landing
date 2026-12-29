import { Everyday } from "@/features/story/scene/everyday/everyday";
import { messagesFor } from "@/shared/i18n/messages";

import { play } from "../play";

it("names every hub", async () => {
  const { written } = await play(<Everyday />);
  for (const { name } of messagesFor("en").story.scene.hubs) expect(written()).toContain(name);
});
