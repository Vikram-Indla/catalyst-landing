import type { MapCardContent, WindowContent } from "../../../src/base/product-window/content";

const theme: MapCardContent = {
  id: "theme",
  kind: "theme",
  kindName: "Theme",
  row: 1,
  column: 0,
  isFollowed: true,
  name: "People wait",
  status: "risk",
  statusName: "At risk",
  figure: "17",
  unit: "days today",
  text: "It was 30",
  links: [{ icon: "project", name: "Online form", note: "Done" }],
};

const okr: MapCardContent = {
  ...theme,
  id: "okr",
  kind: "okr",
  kindName: "OKR",
  row: 2,
  under: "theme",
  name: "Answer in 10 days",
  status: "good",
  statusName: "On track",
};

const project: MapCardContent = {
  ...theme,
  id: "project",
  kind: "project",
  kindName: "Project card",
  row: 2,
  column: 2,
  under: "theme",
  isFollowed: false,
  name: "45 days late",
  status: "off",
  statusName: "Off track",
  figure: "45",
};

/** A card with two under it. */
export const cards = { theme, okr, project };

/** A small product screen for the tests of its parts. */
export const example: WindowContent = {
  label: "The product",
  search: "Search",
  create: "Create",
  person: "SA",
  hub: "STRATA",
  areas: [
    {
      name: "Strategy",
      pages: [
        { name: "Command Centre", icon: "dashboard" },
        { name: "Themes", icon: "shapes" },
      ],
    },
    { name: "Reporting", pages: [{ name: "Reports", icon: "files" }] },
  ],
  current: "Command Centre",
  state: "Activated",
  views: ["Strategy Map", "Executive"],
  cycle: "FY2027",
  filter: "Filter",
  map: {
    label: "Cards",
    behind: "Connected to",
    close: "Close",
    start: "okr",
    cards: [theme, okr, project],
  },
};
