import dynamic from "next/dynamic";
import type { ComponentType } from "react";

import type { HubSceneProps, Tale } from "../../scene/hubs/hub-stage";

/** The scene of each hub and each sector, fetched only on the page that tells its story. */
export const scenes: { readonly [Slug in Tale]: ComponentType<HubSceneProps<Slug>> } = {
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
  government: dynamic(
    async () => (await import("../../scene/sectors/government/government-scene")).GovernmentScene,
    { ssr: false },
  ),
  telecom: dynamic(
    async () => (await import("../../scene/sectors/telecom/telecom-scene")).TelecomScene,
    { ssr: false },
  ),
  banking: dynamic(
    async () => (await import("../../scene/sectors/banking/banking-scene")).BankingScene,
    { ssr: false },
  ),
};
