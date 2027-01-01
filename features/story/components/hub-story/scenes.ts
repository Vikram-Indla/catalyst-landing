import dynamic from "next/dynamic";
import type { ComponentType } from "react";

import type { HubSlug } from "@/shared/functions/hubs/hubs";

import type { HubSceneProps } from "../../scene/hubs/hub-stage";

/** Each hub's scene, fetched only on the page that tells its story. */
export const scenes: { readonly [Slug in HubSlug]: ComponentType<HubSceneProps<Slug>> } = {
  projects: dynamic(
    async () => (await import("../../scene/hubs/projects/projects-scene")).ProjectsScene,
    { ssr: false },
  ),
  products: dynamic(
    async () => (await import("../../scene/hubs/products/products-scene")).ProductsScene,
    { ssr: false },
  ),
  ideas: dynamic(async () => (await import("../../scene/hubs/ideas/ideas-scene")).IdeasScene, {
    ssr: false,
  }),
  tests: dynamic(async () => (await import("../../scene/hubs/checks/tests-scene")).TestsScene, {
    ssr: false,
  }),
  releases: dynamic(
    async () => (await import("../../scene/hubs/releases/releases-scene")).ReleasesScene,
    { ssr: false },
  ),
  incidents: dynamic(
    async () => (await import("../../scene/hubs/incidents/incidents-scene")).IncidentsScene,
    { ssr: false },
  ),
  tasks: dynamic(async () => (await import("../../scene/hubs/tasks/tasks-scene")).TasksScene, {
    ssr: false,
  }),
  folio: dynamic(async () => (await import("../../scene/hubs/folio/folio-scene")).FolioScene, {
    ssr: false,
  }),
};
