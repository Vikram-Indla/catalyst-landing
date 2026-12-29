"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import { type Group, Mesh, MeshStandardMaterial, PCFShadowMap } from "three";

import { story } from "@/story/story";

import { Goal, Result } from "./goal";
import { applyTheme, disposeKit, type Theme } from "./kit";
import { Incident, Release } from "./live";
import { Measures } from "./measures";
import { Folio, Tasks } from "./people";
import { Rig } from "./rig";
import { Work } from "./work";

interface SceneProps {
  /** Render only while the stage is on screen. */
  readonly live: boolean;
  /** Reduced motion: draw a frame only when the scroll asks for one. */
  readonly still: boolean;
  readonly maxDpr: number;
  readonly theme: Theme;
  readonly shadows: boolean;
  readonly onReady: () => void;
}

const REACH = 7;

/** The whole world: one goal and everything that happens to it, lit softly, turning a little as the story moves on. */
function World({ theme, shadows, onReady }: Pick<SceneProps, "theme" | "shadows" | "onReady">) {
  useState(() => applyTheme(theme));
  const { scene, invalidate } = useThree();
  const group = useRef<Group>(null);

  useEffect(() => {
    scene.traverse((object) => {
      if (!(object instanceof Mesh) || !(object.material instanceof MeshStandardMaterial)) return;
      object.castShadow = true;
      object.receiveShadow = true;
    });
    story.invalidate = invalidate;
    invalidate();
    const frame = requestAnimationFrame(() => requestAnimationFrame(onReady));
    return () => {
      cancelAnimationFrame(frame);
      story.invalidate = null;
      disposeKit();
    };
  }, [scene, invalidate, onReady]);

  useFrame((state, delta) => {
    if (!group.current) return;
    const time = story.reduced ? 0 : state.clock.elapsedTime;
    const lead = story.rtl ? -1 : 1;
    const turn = lead * (Math.sin(story.t * 0.85 - 1.3) * 0.2) + (time ? story.px * 0.05 + Math.sin(time * 0.3) * 0.012 : 0);
    const nod = 0.1 + (time ? story.py * 0.025 + Math.sin(time * 0.37) * 0.006 : 0);
    const k = story.reduced ? 1 : 1 - Math.exp(-Math.min(delta, 0.05) * 5);
    group.current.rotation.y += (turn - group.current.rotation.y) * k;
    group.current.rotation.x += (nod - group.current.rotation.x) * k;
  });

  return (
    <>
      <hemisphereLight args={[0xffffff, 0xe6ecf5, 2.05]} />
      <directionalLight
        position={[2.2, 6, 15]}
        intensity={1.5}
        castShadow={shadows}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-radius={12}
        shadow-camera-near={2}
        shadow-camera-far={30}
        shadow-camera-left={-REACH}
        shadow-camera-right={REACH}
        shadow-camera-top={REACH}
        shadow-camera-bottom={-REACH}
      />
      <group ref={group} rotation={[0.1, story.rtl ? 0.19 : -0.19, 0]}>
        <mesh position={[0, 0, -0.5]} receiveShadow>
          <planeGeometry args={[40, 30]} />
          <shadowMaterial transparent opacity={theme === "dark" ? 0.3 : 0.075} />
        </mesh>
        <Measures />
        <Goal />
        <Work />
        <Release />
        <Incident />
        <Tasks />
        <Folio />
        <Result />
      </group>
    </>
  );
}

/** The 3D story: one canvas behind the page's words. Loaded after the page's first paint. */
export default function Scene({ live, still, maxDpr, theme, shadows, onReady }: SceneProps) {
  return (
    <Canvas
      flat
      dpr={[1, maxDpr]}
      shadows={shadows ? { type: PCFShadowMap } : false}
      frameloop={!live ? "never" : still ? "demand" : "always"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", stencil: false }}
      camera={{ fov: 28, near: 1, far: 80, position: [0, 0, 16.5] }}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden
    >
      <Rig />
      <World key={theme} theme={theme} shadows={shadows} onReady={onReady} />
    </Canvas>
  );
}
