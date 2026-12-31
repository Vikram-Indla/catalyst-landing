"use client";

import { StoryFrame } from "@catalyst/design-system";
import { type ComponentType, useEffect, useRef } from "react";

import { sections } from "@/shared/functions/site/site";
import type { Messages } from "@/shared/i18n/messages";

import { followScroll, scrollToModule } from "../../logic/follow-scroll";
import { evenTime } from "../../logic/hubs/even-time";
import { useMedia } from "../../logic/use-media";
import type { HubSceneProps, Tale } from "../../scene/hubs/hub-stage";
import { Stage } from "../story-section/stage";
import { scenes } from "./scenes";

interface StoryProps<Slug extends Tale> {
  readonly tale: Slug;
  readonly label: string;
  readonly hint: string;
  readonly told: Pick<Messages["hubs"]["tests"], "steps" | "marks" | "stage">;
  readonly words: HubSceneProps<Slug>["words"];
  readonly isRtl: boolean;
}

/** One story: the view stays still while scrolling moves it on, step by step. */
export function Story<Slug extends Tale>(props: StoryProps<Slug>) {
  const { tale, label, hint, told, words, isRtl } = props;
  const root = useRef<HTMLElement>(null);
  const isStill = useMedia("(prefers-reduced-motion: reduce)");
  useEffect(
    () => (root.current === null ? undefined : followScroll(root.current, evenTime, isStill)),
    [isStill],
  );
  const TaleScene: ComponentType<HubSceneProps<Slug>> = scenes[tale];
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
          draw={(frame) => <TaleScene {...frame} words={words} />}
        />
      }
      onPick={(module) => {
        if (root.current !== null) scrollToModule(root.current, evenTime, module);
      }}
    />
  );
}
