"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { useEffect } from "react";
import { ACESFilmicToneMapping, Color, Fog, type Object3D, PMREMGenerator, SRGBColorSpace } from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

import { story } from "@/story/story";

import { disposeKit, tone } from "./kit";
import { Approval } from "./parts/approval";
import { Dashboard } from "./parts/dashboard";
import { Incident, Product, Project, Tasks, Test } from "./parts/modules";
import { Pack } from "./parts/pack";
import { Tree } from "./parts/tree";
import { Dust, Floor } from "./parts/world";
import { Rig } from "./rig";

export interface SceneProps {
  /** Render every frame. False pauses the renderer: off screen, or in a hidden tab. */
  readonly live: boolean;
  /** Reduced motion: still scenes, drawn only when the story changes. */
  readonly still: boolean;
  /** The most device pixels per CSS pixel the renderer may use. */
  readonly maxDpr: number;
  readonly onReady: () => void;
}

/** Sets the air and the reflections once, and frees them with the scene. */
function Atmosphere({ onReady }: { readonly onReady: () => void }) {
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);
  const camera = useThree((state) => state.camera);
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    gl.toneMapping = ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.05;
    gl.outputColorSpace = SRGBColorSpace;
    scene.background = new Color(tone.night);
    scene.fog = new Fog(tone.night, 16, 46);
    const pmrem = new PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const env = pmrem.fromScene(room, 0.04);
    scene.environment = env.texture;
    scene.environmentIntensity = 0.42;
    story.invalidate = invalidate;
    let live = true;
    // Everything goes to the graphics card before the scene shows, so no story stutters the first time it comes into view.
    void document.fonts.ready.then(() =>
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (!live) return;
          const hidden: Object3D[] = [];
          const culled: Object3D[] = [];
          scene.traverse((object) => {
            if (!object.visible) hidden.push(object);
            if (object.frustumCulled) culled.push(object);
          });
          hidden.forEach((object) => (object.visible = true));
          culled.forEach((object) => (object.frustumCulled = false));
          gl.render(scene, camera);
          hidden.forEach((object) => (object.visible = false));
          culled.forEach((object) => (object.frustumCulled = true));
          invalidate();
          requestAnimationFrame(onReady);
        }),
      ),
    );
    return () => {
      live = false;
      story.invalidate = null;
      scene.environment = null;
      env.dispose();
      room.dispose();
      pmrem.dispose();
      disposeKit();
    };
  }, [gl, scene, camera, invalidate, onReady]);
  return null;
}

/** The whole 3D film: one canvas, one world, a station for each module along one thread. Loaded after the page's first paint. */
export default function Scene({ live, still, maxDpr, onReady }: SceneProps) {
  return (
    <Canvas
      dpr={[1, maxDpr]}
      frameloop={!live ? "never" : still ? "demand" : "always"}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance", stencil: false }}
      camera={{ fov: 32, near: 0.5, far: 140, position: [-1.6, 1.7, 15] }}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden
    >
      <Atmosphere onReady={onReady} />
      <hemisphereLight args={[0xcfe1fd, 0x18191a, 0.55]} />
      <directionalLight position={[5, 9, 7]} intensity={1.7} />
      <directionalLight position={[-7, 3, -8]} intensity={0.9} color={0x8fb8f6} />
      <Floor />
      <Dust />
      <Dashboard />
      <Tree />
      <Project />
      <Product />
      <Approval />
      <Test />
      <Incident />
      <Tasks />
      <Pack />
      <Rig />
    </Canvas>
  );
}
