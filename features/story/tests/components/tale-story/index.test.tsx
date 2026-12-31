import { screen } from "@testing-library/react";

import { TaleStory } from "@/features/story/components/tale-story";
import { hubSlugs } from "@/shared/functions/hubs/hubs";
import { sectorSlugs } from "@/shared/functions/sectors/sectors";
import { messagesFor } from "@/shared/i18n/messages";
import { show } from "@/shared/tests/fixtures/show";

it.each([...hubSlugs, ...sectorSlugs])(
  "tells the story of %s in words, also without the scene",
  (tale) => {
    show(<TaleStory tale={tale} />);
    const { hubs, sectors, shell } = messagesFor("en");
    expect(
      screen.getByRole("region", { name: { ...shell.hubs, ...shell.sectors }[tale].name }),
    ).toBeVisible();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      { ...hubs, ...sectors }[tale].steps[0]?.title ?? "",
    );
    expect(screen.getByText(hubs.scroll)).toBeInTheDocument();
  },
);
