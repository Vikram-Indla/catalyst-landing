import { useLocale, useMessages } from "next-intl";

import type { HubSlug } from "@/shared/functions/hubs/hubs";
import { directionOf } from "@/shared/i18n/locale";

import { Story } from "./story.client";

interface HubStoryProps {
  readonly hub: HubSlug;
}

/** A hub's own story, which opens the hub's page and is told while the visitor scrolls. */
export function HubStory({ hub }: HubStoryProps) {
  const { shell, hubs } = useMessages();
  const { steps, marks, stage, scene } = hubs[hub];
  return (
    <Story
      hub={hub}
      label={shell.hubs[hub].name}
      hint={hubs.scroll}
      told={{ steps, marks, stage }}
      words={scene}
      isRtl={directionOf(useLocale()) === "rtl"}
    />
  );
}
