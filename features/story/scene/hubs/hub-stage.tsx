import type { ReactNode } from "react";

import type { Messages } from "@/shared/i18n/messages";

import { Scene, type SceneFrame } from "../scene";

/** What a hub's scene is given: the page's frame and the hub's own words. */
export interface HubSceneProps<Slug extends keyof Messages["hubs"]> extends SceneFrame {
  readonly words: Extract<Messages["hubs"][Slug], { readonly scene: unknown }>["scene"];
}

interface HubStageProps extends SceneFrame {
  readonly children: ReactNode;
}

const steady = () => 1;

/** The stage of a hub's own story, seen from one steady distance. */
export function HubStage({ children, ...frame }: HubStageProps) {
  return (
    <Scene {...frame} zoomAt={steady} closest={0.84}>
      {children}
    </Scene>
  );
}
