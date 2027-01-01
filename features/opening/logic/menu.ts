import type { ProductMenuArea } from "@catalyst/design-system";

type PageIcon = ProductMenuArea["pages"][number]["icon"];

/** The icon of each page in STRATA's menu, area by area, in the order of their words. */
export const menuIcons: readonly (readonly PageIcon[])[] = [
  ["dashboard", "timeline", "shapes", "objective", "feedback"],
  ["project", "link"],
  ["briefcase", "goal", "chart-trend-up", "status-warning"],
  ["data-flow", "data-number", "camera", "settings"],
  ["book-with-bookmark", "tools", "check-circle", "tree", "chart-bar", "list-checklist"],
  ["dashboard", "people-group", "decision", "files", "tasks", "lab-history"],
  [
    "layout-two-columns-sidebar-left",
    "book-with-bookmark",
    "cloud-arrow-up",
    "merge-success",
    "clipboard",
  ],
  ["dashboard"],
  [
    "customize",
    "people-group",
    "office-building",
    "decision",
    "target",
    "data-number",
    "upload",
    "data-flow",
    "field",
    "notification",
    "files",
    "book-with-bookmark",
    "lab-jira",
    "book-with-bookmark",
    "archive-box",
    "merge-success",
  ],
];
