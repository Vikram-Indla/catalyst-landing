import type { HubSlug } from "@/shared/functions/hubs/hubs";
import type { SectorSlug } from "@/shared/functions/sectors/sectors";

/** A part of Catalyst that takes a problem away: STRATA or one of the hubs. */
export type Answer = HubSlug | "strata";

/** What takes each problem of a sector away, in the order the words list the problems. */
export const answers: Readonly<Record<SectorSlug, readonly (readonly Answer[])[]>> = {
  government: [
    ["strata"],
    ["strata"],
    ["strata", "projects"],
    ["strata", "releases"],
    ["strata", "projects"],
    ["tests", "releases"],
    ["folio"],
    ["strata"],
  ],
  telecom: [
    ["strata"],
    ["projects"],
    ["projects", "tasks"],
    ["incidents"],
    ["releases"],
    ["products", "releases"],
    ["tests"],
    ["strata"],
  ],
  banking: [
    ["projects", "tasks"],
    ["tasks", "strata"],
    ["releases"],
    ["releases", "strata"],
    ["tests"],
    ["incidents"],
    ["ideas", "products"],
    ["folio"],
  ],
};
