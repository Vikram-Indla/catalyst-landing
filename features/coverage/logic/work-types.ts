import type { Tag } from "@catalyst/design-system";

/** The icon and colour the product gives each kind of work item, in the order of `types` in the messages. */
export const workTypes: readonly Omit<Tag, "name">[] = [
  { icon: "epic", tone: "purple" },
  { icon: "star-unstarred", tone: "teal" },
  { icon: "story", tone: "green" },
  { icon: "task", tone: "blue" },
  { icon: "subtasks", tone: "blue" },
  { icon: "bug", tone: "red" },
  { icon: "incident", tone: "orange" },
  { icon: "changes", tone: "teal" },
  { icon: "lightbulb", tone: "yellow" },
];
