import type { ReactNode } from "react";

import { type BarLink, Frame } from "./frame.client";

interface TopBarProps {
  readonly label: string;
  readonly openLabel: string;
  readonly closeLabel: string;
  readonly links: readonly BarLink[];
  readonly signIn: BarLink;
  readonly brand: ReactNode;
  readonly tools: ReactNode;
  readonly action: ReactNode;
}

/** The bar that stays at the top: the brand, the page's sections, the tools and one action. Narrow screens fold the links away. */
export function TopBar(props: TopBarProps) {
  return <Frame {...props} />;
}
