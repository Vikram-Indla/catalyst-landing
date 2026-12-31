import type { IconName } from "@catalyst/design-system";

type KindTone = "purple" | "green" | "blue" | "sky" | "red" | "amber";

interface Kind {
  readonly icon: IconName;
  readonly tone: KindTone;
}

/** The icon and colour of everything the hub stories show, as Catalyst has them. */
export const kinds = {
  epic: { icon: "epic", tone: "purple" },
  story: { icon: "story", tone: "green" },
  task: { icon: "task", tone: "blue" },
  subtask: { icon: "subtasks", tone: "sky" },
  bug: { icon: "bug", tone: "red" },
  goal: { icon: "objective", tone: "blue" },
  urgent: { icon: "status-warning", tone: "amber" },
  idea: { icon: "lightbulb", tone: "amber" },
  asked: { icon: "feedback", tone: "sky" },
  test: { icon: "flask", tone: "sky" },
  release: { icon: "release", tone: "green" },
  done: { icon: "check-mark", tone: "green" },
  change: { icon: "changes", tone: "sky" },
  incident: { icon: "incident", tone: "red" },
  project: { icon: "project", tone: "blue" },
  page: { icon: "book-with-bookmark", tone: "amber" },
  roadmap: { icon: "roadmap", tone: "purple" },
  site: { icon: "phone", tone: "purple" },
  office: { icon: "office-building", tone: "blue" },
} as const satisfies Readonly<Record<string, Kind>>;
