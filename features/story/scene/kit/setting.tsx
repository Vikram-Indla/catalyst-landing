import { createContext, type ReactNode, use, useMemo } from "react";

interface SettingInput {
  readonly isRtl: boolean;
  readonly isNarrow: boolean;
}

/** What every part of a scene goes by: the way the page reads, and whether the screen is narrow. */
export interface Setting extends SettingInput {
  readonly lead: 1 | -1;
  readonly start: "left" | "right";
  readonly end: "left" | "right";
}

const SettingContext = createContext<Setting | undefined>(undefined);

interface SettingScopeProps extends SettingInput {
  readonly children: ReactNode;
}

/** Gives a scene its direction; `lead` is 1 where the page reads to the right and -1 to the left. */
export function SettingScope({ isRtl, isNarrow, children }: SettingScopeProps) {
  const setting = useMemo<Setting>(
    () => ({
      isRtl,
      isNarrow,
      lead: isRtl ? -1 : 1,
      start: isRtl ? "right" : "left",
      end: isRtl ? "left" : "right",
    }),
    [isRtl, isNarrow],
  );
  return <SettingContext value={setting}>{children}</SettingContext>;
}

/** The setting of the scene around a part. */
export function useSetting(): Setting {
  const setting = use(SettingContext);
  if (setting === undefined) throw new Error("A part of the scene needs its setting around it");
  return setting;
}
