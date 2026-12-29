import type { WindowContent } from "../../../src/base/product-window/content";

/** A small product screen for the tests of its parts. */
export const example: WindowContent = {
  label: "The product",
  search: "Search",
  create: "Create",
  person: "SA",
  hub: "STRATA",
  areas: ["Strategy", "Reporting"],
  menu: ["Themes", "OKRs"],
  current: "OKRs",
  title: "Approve permits",
  status: "On track",
  facts: [{ name: "Owner", value: "Sara" }],
  measure: "Days",
  figures: [
    { name: "Start", value: 30 },
    { name: "Now", value: 17 },
  ],
  legend: { actual: "Actual", plan: "Plan" },
  trend: { months: ["Jan", "Feb", "Mar"], actual: [30, 17], target: 10 },
  work: "Permit work",
  progress: { label: "1 of 2 done", share: 0.5 },
  pieces: [
    { code: "PRM-1", name: "Form", state: "done", stateName: "Done", owner: "SA" },
    { code: "PRM-2", name: "Check", state: "todo", stateName: "To do", owner: "OK" },
  ],
};
