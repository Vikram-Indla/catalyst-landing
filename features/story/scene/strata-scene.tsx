import { zoomAt } from "../logic/shots";
import { Everyday } from "./everyday/everyday";
import { Execution } from "./execution/execution";
import { Goal } from "./goal/goal";
import { Result } from "./goal/result";
import { type SceneWords, WordsScope } from "./kit/words";
import { Scene, type SceneFrame } from "./scene";
import { Scorecard } from "./scorecard/scorecard";
import { Strategy } from "./strategy/strategy";
import { Value } from "./value/value";

interface StrataSceneProps extends SceneFrame {
  readonly words: SceneWords;
}

/** The story of STRATA: one goal and everything that happens to it. */
export function StrataScene({ words, ...frame }: StrataSceneProps) {
  return (
    <Scene {...frame} zoomAt={zoomAt}>
      <WordsScope words={words}>
        <Strategy />
        <Goal />
        <Execution />
        <Value />
        <Scorecard />
        <Everyday />
        <Result />
      </WordsScope>
    </Scene>
  );
}
