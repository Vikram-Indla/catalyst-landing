import type { MapCardContent, WindowContent } from "../../../src/base/product-window/content";

const theme: MapCardContent = {
  kind: "theme",
  kindName: "Theme",
  column: 6,
  perspective: "customer",
  isFollowed: true,
  name: "Faster services",
  state: "Activated",
  owner: "Sara",
  status: "risk",
  statusName: "At risk",
  beside: "60% of the cycle",
  bar: [
    { share: 0.5, tone: "good" },
    { share: 0.5, tone: "off" },
  ],
  summary: "1 on track, 1 needs attention",
  next: "Review 1 OKR",
  isCalm: false,
};

const okr: MapCardContent = {
  ...theme,
  kind: "okr",
  kindName: "OKR",
  column: 3,
  under: 6,
  name: "Approve permits",
  status: "good",
  statusName: "On track",
  beside: undefined,
  next: "Nothing needs you",
  isCalm: true,
};

const keyResult: MapCardContent = {
  ...okr,
  kind: "keyResult",
  kindName: "Key result",
  column: 1,
  under: 3,
  perspective: "financial",
  name: "Days to approve",
  state: undefined,
  owner: undefined,
  expected: "Expected by May 31: 19",
};

/** One card of each kind, each under the one before it. */
export const cards = { theme, okr, keyResult };

/** A small product screen for the tests of its parts. */
export const example: WindowContent = {
  label: "The product",
  search: "Search",
  create: "Create",
  person: "SA",
  hub: "STRATA",
  areas: ["Strategy", "Reporting"],
  menu: ["Command Centre", "Themes"],
  current: "Command Centre",
  state: "Activated",
  views: ["Strategy Map", "Executive"],
  cycle: "FY2027",
  filter: "Filter",
  map: {
    cards: [theme, okr, keyResult],
    overview: "Map overview",
    zoom: "100%",
    legend: { customer: "Customer", financial: "Financial", link: "Theme to OKR" },
  },
};
