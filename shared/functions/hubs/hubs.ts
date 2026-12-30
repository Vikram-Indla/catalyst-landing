import type { Tag } from "@catalyst/design-system";

/** The hubs beside STRATA in the order the page names them, each with a page of its own at `features/<slug>`. */
export const hubSlugs = [
  "projects",
  "products",
  "ideas",
  "tests",
  "releases",
  "incidents",
  "tasks",
  "folio",
] as const;

/** One of the hubs, by its name in the address. */
export type HubSlug = (typeof hubSlugs)[number];

/** How a hub is shown wherever it is named. */
export type HubLook = Pick<Tag, "icon" | "tone">;

/** The icon and colour of each hub. */
export const hubLooks: Readonly<Record<HubSlug, HubLook>> = {
  projects: { icon: "project", tone: "blue" },
  products: { icon: "roadmap", tone: "purple" },
  ideas: { icon: "lightbulb", tone: "yellow" },
  tests: { icon: "flask", tone: "teal" },
  releases: { icon: "release", tone: "green" },
  incidents: { icon: "incident", tone: "red" },
  tasks: { icon: "tasks", tone: "blue" },
  folio: { icon: "book-with-bookmark", tone: "orange" },
};

/** Whether part of an address names a hub. */
export function isHub(slug: string): slug is HubSlug {
  return hubSlugs.some((known) => known === slug);
}

/** The path of a hub's page inside a language. */
export function hubPath(slug: HubSlug): string {
  return `/features/${slug}`;
}
