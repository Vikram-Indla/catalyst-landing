import { useThree } from "@react-three/fiber";
import { useEffect, useState } from "react";
import { type Group, Mesh, MeshStandardMaterial, type Object3D } from "three";

import { story } from "../logic/state";
import { Goal } from "./goal/goal";
import { Result } from "./goal/result";
import { applyPalette, disposePalette, readToken } from "./kit/palette";
import { useSetting } from "./kit/setting";
import { disposeSolids } from "./kit/solid";
import { useAct } from "./kit/use-act";
import { Lights } from "./lights";
import { Incident } from "./live/incident";
import { Release } from "./live/release";
import { Strata } from "./strata/strata";
import { Folio } from "./team/folio";
import { Tasks } from "./team/tasks";
import { Work } from "./work/work";

interface WorldProps {
  readonly hasShadows: boolean;
  readonly onReady: (isReady: boolean) => void;
}

function takeLight(object: Object3D): void {
  if (!(object instanceof Mesh) || !(object.material instanceof MeshStandardMaterial)) return;
  object.castShadow = true;
  object.receiveShadow = true;
}

function useStart(onReady: WorldProps["onReady"]): void {
  const { scene, gl, invalidate } = useThree();
  useEffect(() => {
    scene.traverse(takeLight);
    story.invalidate = invalidate;
    invalidate();
    const canvas = gl.domElement;
    const onLost = () => {
      onReady(false);
    };
    const onBack = () => {
      onReady(true);
    };
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onBack);
    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(onBack);
    });
    return () => {
      cancelAnimationFrame(frame);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onBack);
      story.invalidate = undefined;
      disposeSolids();
      disposePalette();
    };
  }, [scene, gl, invalidate, onReady]);
}

/** The whole world: one goal and everything that happens to it, turning a little as the story moves on. */
export function World({ hasShadows, onReady }: WorldProps) {
  useState(applyPalette);
  useStart(onReady);
  const { lead } = useSetting();
  const world = useAct<Group>((group, t, seconds) => {
    const [x, y] = seconds > 0 ? [story.pointerX, story.pointerY] : [0, 0];
    const turn = lead * Math.sin(t * 0.85 - 1.3) * 0.2 + x * 0.05 + Math.sin(seconds * 0.3) * 0.012;
    const nod = 0.1 + y * 0.025 + Math.sin(seconds * 0.37) * 0.006;
    const k = seconds > 0 ? 0.08 : 1;
    group.rotation.y += (turn - group.rotation.y) * k;
    group.rotation.x += (nod - group.rotation.x) * k;
  });
  return (
    <>
      <Lights hasShadows={hasShadows} />
      <group ref={world} rotation={[0.1, -0.19 * lead, 0]}>
        <mesh position={[0, 0, -0.5]} receiveShadow>
          <planeGeometry args={[40, 30]} />
          <shadowMaterial transparent opacity={Number(readToken("shadow"))} />
        </mesh>
        <Strata />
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
