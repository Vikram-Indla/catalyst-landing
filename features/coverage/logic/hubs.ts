import type { Tag } from "@catalyst/design-system";

/** The icon and colour of each hub of the daily work, in the order of `daily` in the messages. */
export const hubs: readonly Omit<Tag, "name">[] = [
  { icon: "project", tone: "blue" },
  { icon: "roadmap", tone: "purple" },
  { icon: "lightbulb", tone: "yellow" },
  { icon: "flask", tone: "teal" },
  { icon: "release", tone: "green" },
  { icon: "incident", tone: "red" },
  { icon: "tasks", tone: "blue" },
  { icon: "book-with-bookmark", tone: "orange" },
];
