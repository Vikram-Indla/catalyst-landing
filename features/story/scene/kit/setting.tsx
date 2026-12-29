import { createContext, type ReactNode, use, useMemo } from "react";

import type { Messages } from "@/shared/i18n/messages";

/** The page's words that the scene uses. */
export type SceneWords = Pick<Messages, "story" | "opening">;

interface SettingInput {
  readonly words: SceneWords;
  readonly isRtl: boolean;
  readonly isNarrow: boolean;
}

/** What every part of the scene goes by: its words, the way the page reads, and whether the screen is narrow. */
export interface Setting extends SettingInput {
  readonly lead: 1 | -1;
  readonly start: "left" | "right";
  readonly end: "left" | "right";
}

const SettingContext = createContext<Setting | undefined>(undefined);

interface SettingScopeProps extends SettingInput {
  readonly children: ReactNode;
}

/** Gives the scene its words and its direction; `lead` is 1 where the page reads to the right and -1 to the left. */
export function SettingScope({ words, isRtl, isNarrow, children }: SettingScopeProps) {
  const setting = useMemo<Setting>(
    () => ({
      words,
      isRtl,
      isNarrow,
      lead: isRtl ? -1 : 1,
      start: isRtl ? "right" : "left",
      end: isRtl ? "left" : "right",
    }),
    [words, isRtl, isNarrow],
  );
  return <SettingContext value={setting}>{children}</SettingContext>;
}

/** The setting of the scene around a part. */
export function useSetting(): Setting {
  const setting = use(SettingContext);
  if (setting === undefined) throw new Error("A part of the scene needs its setting around it");
  return setting;
}
