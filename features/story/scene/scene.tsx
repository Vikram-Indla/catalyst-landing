import { Canvas } from "@react-three/fiber";
import { useCallback, useState } from "react";
import { PCFShadowMap } from "three";

import type { Quality } from "../logic/quality";
import { type SceneWords, SettingScope } from "./kit/setting";
import { Pace } from "./pace";
import { Rig } from "./rig";
import { World } from "./world";

interface SceneProps {
  readonly words: SceneWords;
  readonly theme: string;
  readonly isLive: boolean;
  readonly isStill: boolean;
  readonly isRtl: boolean;
  readonly isNarrow: boolean;
  readonly quality: Quality;
  readonly onReady: (isReady: boolean) => void;
}

function loopFor(isLive: boolean, isStill: boolean): "never" | "demand" | "always" {
  if (!isLive) return "never";
  return isStill ? "demand" : "always";
}

/** The 3D story: one canvas behind the page's words. It draws only while the visitor can see it. */
export function Scene(props: SceneProps) {
  const { words, theme, isLive, isStill, isRtl, isNarrow, quality, onReady } = props;
  const [isSlow, setSlow] = useState(false);
  const onSlow = useCallback(() => {
    setSlow(true);
  }, []);
  return (
    <Canvas
      flat
      dpr={isSlow ? 1 : [1, quality.maxDpr]}
      shadows={quality.hasShadows ? { type: PCFShadowMap } : false}
      frameloop={loopFor(isLive, isStill)}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", stencil: false }}
      camera={{ fov: 28, near: 1, far: 80, position: [0, 0, 16.5] }}
      aria-hidden
    >
      <SettingScope words={words} isRtl={isRtl} isNarrow={isNarrow}>
        <Rig />
        {isStill ? null : <Pace onSlow={onSlow} />}
        <World
          key={`${theme}-${String(isNarrow)}`}
          hasShadows={quality.hasShadows}
          onReady={onReady}
        />
      </SettingScope>
    </Canvas>
  );
}
