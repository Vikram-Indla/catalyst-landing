import type { ComponentProps } from "react";

import { Frame } from "./frame.client";

/** The bar that stays at the top: the brand, its menus of pages, the page's sections, the tools and one action. Narrow screens fold the links away. */
export function TopBar(props: ComponentProps<typeof Frame>) {
  return <Frame {...props} />;
}
