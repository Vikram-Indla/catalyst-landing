import type { ReactNode } from "react";

import type { HubSlug } from "@/shared/functions/hubs/hubs";
import type { SectorSlug } from "@/shared/functions/sectors/sectors";
import type { Messages } from "@/shared/i18n/messages";

import { Scene, type SceneFrame } from "../scene";

/** Everything with a story of its own on a page of its own: the hubs and the sectors. */
export type Tale = HubSlug | SectorSlug;

type Tales = Pick<Messages["hubs"], HubSlug> & Pick<Messages["sectors"], SectorSlug>;

/** What a story's scene is given: the page's frame and the story's own words. */
export interface HubSceneProps<Slug extends Tale> extends SceneFrame {
  readonly words: Tales[Slug]["scene"];
}

interface HubStageProps extends SceneFrame {
  readonly children: ReactNode;
}

const steady = () => 1;

/** The stage of a hub's or a sector's own story, seen from one steady distance. */
export function HubStage({ children, ...frame }: HubStageProps) {
  return (
    <Scene {...frame} zoomAt={steady}>
      {children}
    </Scene>
  );
}
