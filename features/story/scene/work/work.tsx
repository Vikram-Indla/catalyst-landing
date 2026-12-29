import { range } from "@/shared/functions/list/list";

import { scores } from "../../logic/ideas";
import { pieceCount } from "../../logic/steps";
import { useSetting } from "../kit/setting";
import { Board } from "./board";
import { Checks } from "./checks";
import { Piece } from "./piece";
import { Score } from "./score";

/** The six pieces, from idea to live, with the scores, the board and the checks they pass through. */
export function Work() {
  const { words } = useSetting();
  return (
    <>
      {range(scores.length).map((n) => (
        <Score key={n} n={n} waiting={words.story.scene.waiting[n - pieceCount]} />
      ))}
      <Board />
      <Checks />
      {range(pieceCount).map((n) => (
        <Piece key={n} n={n} />
      ))}
    </>
  );
}
