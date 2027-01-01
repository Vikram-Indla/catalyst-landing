import { screen } from "@testing-library/react";

import { HubStory } from "@/features/story/components/hub-story";
import { hubSlugs } from "@/shared/functions/hubs/hubs";
import { messagesFor } from "@/shared/i18n/messages";
import { show } from "@/shared/tests/fixtures/show";

it.each(hubSlugs)("tells the story of %s in words, also without the scene", (hub) => {
  show(<HubStory hub={hub} />);
  const { hubs, shell } = messagesFor("en");
  expect(screen.getByRole("region", { name: shell.hubs[hub].name })).toBeVisible();
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    hubs[hub].steps[0]?.title ?? "",
  );
  expect(screen.getByText(hubs.scroll)).toBeInTheDocument();
});
