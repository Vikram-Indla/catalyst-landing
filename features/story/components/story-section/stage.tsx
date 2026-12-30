import { StageFrame } from "@catalyst/design-system";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { isDark, subscribeTheme } from "@/shared/functions/theme/theme";

import { followStage } from "../../logic/follow-stage";
import { useMedia } from "../../logic/use-media";
import { useQuality } from "../../logic/use-quality";
import type { SceneFrame } from "../../scene/scene";
import { SceneGuard } from "./scene-guard";

interface StageProps {
  readonly label: string;
  readonly title: string;
  readonly items: readonly string[];
  readonly isRtl: boolean;
  readonly isStill: boolean;
  readonly draw: (frame: SceneFrame) => ReactNode;
}

const lightOnTheServer = () => false;

/** The scene beside the words. It loads after the page and runs only while it is on screen; a drawing stands in for it. */
export function Stage({ label, title, items, isRtl, isStill, draw }: StageProps) {
  const stage = useRef<HTMLDivElement>(null);
  const [isReady, setReady] = useState(false);
  const [isLive, setLive] = useState(false);
  const quality = useQuality();
  const isNarrow = useMedia("(max-width: 767px)");
  const dark = useSyncExternalStore(subscribeTheme, isDark, lightOnTheServer);
  useEffect(() => (stage.current === null ? undefined : followStage(stage.current, setLive)), []);
  const onFail = useCallback(() => {
    setReady(false);
  }, []);
  return (
    <StageFrame ref={stage} label={label} title={title} items={items} isReady={isReady}>
      {quality === undefined ? null : (
        <SceneGuard onFail={onFail}>
          {draw({
            theme: dark ? "dark" : "light",
            isLive,
            isStill,
            isRtl,
            isNarrow,
            quality,
            onReady: setReady,
          })}
        </SceneGuard>
      )}
    </StageFrame>
  );
}
