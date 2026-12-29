import { useEffect, useMemo } from "react";
import { type Group, Mesh, SphereGeometry } from "three";

import { nth } from "@/shared/functions/list/list";

import { bandOf, ringAt, scoreAt, sectorOf } from "../../logic/scorecard";
import { Bow } from "../kit/bow";
import { solid } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useAct, useMade } from "../kit/use-act";
import { bandTones } from "./bands";

const radius = 1.22;
const gap = 0.026;

interface SectorProps {
  readonly n: number;
}

function useBow(n: number, thick: number): Bow {
  const { lead } = useSetting();
  const bow = useMemo(() => {
    const { from, share } = sectorOf(n);
    return new Bow({ radius, thick, from: from + gap, share: share - gap * 2, lead });
  }, [n, thick, lead]);
  useEffect(
    () => () => {
      bow.geometry.dispose();
    },
    [bow],
  );
  return bow;
}

const newTrackEnd = () => new SphereGeometry(0.11, 18, 12);
const newFillEnd = () => new SphereGeometry(0.15, 18, 12);

/** One perspective's part of the ring, as long as its weight and filled as far as its score. */
export function Sector({ n }: SectorProps) {
  const [track, fill] = [useBow(n, 0.11), useBow(n, 0.15)];
  const [trackEnd, fillEnd] = [useMade(newTrackEnd), useMade(newFillEnd)];
  const back = useAct<Group>((group, t) => {
    const shown = ringAt(t);
    group.visible = shown > 0.01;
    const end = track.showTo(shown);
    group.children[1]?.position.copy(end);
  });
  const front = useAct<Group>((group, t) => {
    const score = scoreAt(n, t);
    group.visible = score > 1;
    const end = fill.showTo(score / 100);
    group.children[1]?.position.copy(end);
    const colour = solid(nth(bandTones, bandOf(score)));
    for (const part of group.children) if (part instanceof Mesh) part.material = colour;
  });
  const [trackStart, fillStart] = [track.pointAt(0), fill.pointAt(0)];
  return (
    <>
      <group ref={back} visible={false}>
        <mesh geometry={track.geometry} material={solid("frame")} />
        <mesh geometry={trackEnd} material={solid("frame")} />
        <mesh geometry={trackEnd} material={solid("frame")} position={trackStart} />
      </group>
      <group ref={front} visible={false}>
        <mesh geometry={fill.geometry} material={solid("green")} />
        <mesh geometry={fillEnd} material={solid("green")} />
        <mesh geometry={fillEnd} material={solid("green")} position={fillStart} />
      </group>
    </>
  );
}
