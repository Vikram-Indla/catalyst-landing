import type { CardKind, MapCardContent } from "./content";

/** The row each kind of card stands in, from the top. */
export const rowOf: Readonly<Record<CardKind, number>> = { theme: 0, okr: 1, keyResult: 2 };

/** The curve from the card above to this one, across a strip 16 wide and 1 high. */
export function linkPath({ column, under = column }: Pick<MapCardContent, "column" | "under">) {
  const [from, to] = [under + 1, column + 1];
  return `M${from} 0C${from} 0.6 ${to} 0.4 ${to} 1`;
}
