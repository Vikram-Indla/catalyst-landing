import { useEffect, useMemo } from "react";
import { type Group, Mesh, SphereGeometry } from "three";

import { Bow } from "../kit/bow";
import { solid, type Tone } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useAct, useMade } from "../kit/use-act";
import type { Point } from "./slab";

interface DialProps {
  readonly radius: number;
  readonly thick?: number | undefined;
  readonly share: (t: number) => number;
  readonly tone: (t: number) => Tone;
  readonly at?: Point | undefined;
}

const newTip = () => new SphereGeometry(1, 18, 12);

/** A round gauge that fills from the top the way the page reads: a clock running down, or a score. */
export function Dial({ radius, thick = 0.1, share, tone, at = [0, 0, 0] }: DialProps) {
  const { lead } = useSetting();
  const [track, fill] = useMemo(() => {
    const shape = { radius, from: 0, share: 1, lead };
    return [new Bow({ ...shape, thick: thick * 0.7 }), new Bow({ ...shape, thick })] as const;
  }, [radius, thick, lead]);
  const tip = useMade(newTip);
  useEffect(
    () => () => {
      track.geometry.dispose();
      fill.geometry.dispose();
    },
    [track, fill],
  );
  const front = useAct<Group>((group, t) => {
    const k = Math.min(1, share(t));
    group.visible = k > 0.005;
    group.children[1]?.position.copy(fill.showTo(k));
    for (const part of group.children) if (part instanceof Mesh) part.material = solid(tone(t));
  });
  return (
    <group position={at}>
      <mesh geometry={track.geometry} material={solid("frame")} />
      <group ref={front}>
        <mesh geometry={fill.geometry} material={solid("blue")} />
        <mesh geometry={tip} material={solid("blue")} scale={thick} />
        <mesh geometry={tip} material={solid("blue")} scale={thick} position={fill.pointAt(0)} />
      </group>
    </group>
  );
}
