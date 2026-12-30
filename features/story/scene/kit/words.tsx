import { createContext, type ReactNode, use } from "react";

import type { Messages } from "@/shared/i18n/messages";

/** The page's words that the story of STRATA uses. */
export type SceneWords = Pick<Messages, "story" | "opening">;

const WordsContext = createContext<SceneWords | undefined>(undefined);

interface WordsScopeProps {
  readonly words: SceneWords;
  readonly children: ReactNode;
}

/** Gives the story of STRATA its words. */
export function WordsScope({ words, children }: WordsScopeProps) {
  return <WordsContext value={words}>{children}</WordsContext>;
}

/** The words of the story of STRATA. */
export function useWords(): SceneWords {
  const words = use(WordsContext);
  if (words === undefined) throw new Error("A part of the story needs its words around it");
  return words;
}
