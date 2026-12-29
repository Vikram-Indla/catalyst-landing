import { colourOf } from "./kit/palette";

interface LightsProps {
  readonly hasShadows: boolean;
}

const reach = 7;

/** One soft light from all around, and one from the front that gives the objects their shadows. */
export function Lights({ hasShadows }: LightsProps) {
  return (
    <>
      <hemisphereLight args={[colourOf("sky-light"), colourOf("ground-light"), 2.05]} />
      <directionalLight
        position={[2.2, 6, 15]}
        intensity={1.5}
        castShadow={hasShadows}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-radius={12}
        shadow-camera-near={2}
        shadow-camera-far={30}
        shadow-camera-left={-reach}
        shadow-camera-right={reach}
        shadow-camera-top={reach}
        shadow-camera-bottom={-reach}
      />
    </>
  );
}
