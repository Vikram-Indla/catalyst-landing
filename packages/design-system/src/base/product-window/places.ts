import type { CardPlace } from "./content";

/** A card's line: up through every card above it and down through every card below. */
export function lineageOf(places: readonly CardPlace[], id: string): ReadonlySet<string> {
  const above = (from: string): readonly string[] => {
    const under = places.find((place) => place.id === from)?.under;
    return under === undefined ? [] : [under, ...above(under)];
  };
  const below = (from: string): readonly string[] =>
    places.filter(({ under }) => under === from).flatMap((place) => [place.id, ...below(place.id)]);
  return new Set([id, ...above(id), ...below(id)]);
}

/** The curve between two cards, across a strip 8 wide and 1 high, its ends running under both. */
export function linkPath(from: number, to: number): string {
  const [start, end] = [from + 1, to + 1];
  return `M${start} 0V0.25C${start} 0.6 ${end} 0.4 ${end} 0.75V1`;
}
