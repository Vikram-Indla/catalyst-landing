import { lane } from "../../logic/pieces";
import { useSetting } from "../kit/setting";
import { Label } from "../parts/label";
import { Show } from "../parts/show";
import { Slab } from "../parts/slab";

/** The board the pieces settle on: three lanes that rise behind them. */
export function Board() {
  const { lead, start, isNarrow, words } = useSetting();
  const { todo, doing, done } = words.opening.screen.states;
  return (
    <Show from={3.82} to={4.98} at={[0, -0.95, -0.2]}>
      {[todo, doing, done].map((name, index) => (
        <group key={name} position={[(index - 1) * lane * lead, 0, 0]}>
          <Slab size={[lane - 0.08, 4.5, 0.08]} round={0.14} tone="lane" />
          <Label
            text={name}
            size={isNarrow ? 0.125 : 0.1}
            weight={600}
            ink="soft"
            align={start}
            at={[-lead * 0.92, 2, 0.05]}
          />
        </group>
      ))}
    </Show>
  );
}
