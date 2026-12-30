"use client";

import { StoryFrame } from "@catalyst/design-system";
import { type ComponentType, useEffect, useRef } from "react";

import type { HubSlug } from "@/shared/functions/hubs/hubs";
import { sections } from "@/shared/functions/site/site";
import type { Messages } from "@/shared/i18n/messages";

import { followScroll, scrollToModule } from "../../logic/follow-scroll";
import { evenTime } from "../../logic/hubs/even-time";
import { useMedia } from "../../logic/use-media";
import type { HubSceneProps } from "../../scene/hubs/hub-stage";
import { Stage } from "../story-section/stage";
import { scenes } from "./scenes";

interface StoryProps<Slug extends HubSlug> {
  readonly hub: Slug;
  readonly label: string;
  readonly hint: string;
  readonly told: Pick<Messages["hubs"][HubSlug], "steps" | "marks" | "stage">;
  readonly words: HubSceneProps<Slug>["words"];
  readonly isRtl: boolean;
}

/** One hub's story: the view stays still while scrolling moves it on, step by step. */
export function Story<Slug extends HubSlug>(props: StoryProps<Slug>) {
  const { hub, label, hint, told, words, isRtl } = props;
  const root = useRef<HTMLElement>(null);
  const isStill = useMedia("(prefers-reduced-motion: reduce)");
  useEffect(
    () => (root.current === null ? undefined : followScroll(root.current, evenTime, isStill)),
    [isStill],
  );
  const HubScene: ComponentType<HubSceneProps<Slug>> = scenes[hub];
  return (
    <StoryFrame
      ref={root}
      id={sections.story}
      label={label}
      hint={hint}
      modules={told.marks}
      steps={told.steps}
      stage={
        <Stage
          {...told.stage}
          isRtl={isRtl}
          isStill={isStill}
          draw={(frame) => <HubScene {...frame} words={words} />}
        />
      }
      onPick={(module) => {
        if (root.current !== null) scrollToModule(root.current, evenTime, module);
      }}
    />
  );
}
