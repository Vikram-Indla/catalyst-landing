import type { Tag } from "@catalyst/design-system";

/** The kinds of organisation the page speaks to, each with a page of its own at `industries/<slug>`. */
export const sectorSlugs = ["government", "telecom", "banking"] as const;

/** One of those kinds, by its name in the address. */
export type SectorSlug = (typeof sectorSlugs)[number];

/** The icon and colour of each kind. */
export const sectorLooks: Readonly<Record<SectorSlug, Pick<Tag, "icon" | "tone">>> = {
  government: { icon: "office-building", tone: "blue" },
  telecom: { icon: "phone", tone: "purple" },
  banking: { icon: "credit-card", tone: "green" },
};

/** Whether part of an address names a kind of organisation. */
export function isSector(slug: string): slug is SectorSlug {
  return sectorSlugs.some((known) => known === slug);
}

/** The path of a sector's page inside a language. */
export function sectorPath(slug: SectorSlug): string {
  return `/industries/${slug}`;
}
