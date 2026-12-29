import { Toggle } from "./toggle.client";

interface ThemeToggleProps {
  readonly toDark: string;
  readonly toLight: string;
}

/** Changes the page between light and dark. */
export function ThemeToggle(props: ThemeToggleProps) {
  return <Toggle {...props} />;
}
