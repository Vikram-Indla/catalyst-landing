"use client";

import { IconButton } from "@catalyst/design-system";
import { useSyncExternalStore } from "react";

import { isDark, setTheme, subscribeTheme } from "@/shared/functions/theme/theme";

interface ToggleProps {
  readonly toDark: string;
  readonly toLight: string;
}

const lightOnTheServer = () => false;

/** The button, named after what it will do. */
export function Toggle({ toDark, toLight }: ToggleProps) {
  const dark = useSyncExternalStore(subscribeTheme, isDark, lightOnTheServer);
  return (
    <IconButton
      icon="theme"
      label={dark ? toLight : toDark}
      onPress={() => {
        setTheme(dark ? "light" : "dark");
      }}
    />
  );
}
