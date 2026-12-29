/** The figures and people on the first screen. They are an example, like the goal itself. */
export const example = {
  actual: [30, 29, 26, 21, 17],
  target: 10,
  states: ["done", "done", "done", "done", "doing", "todo"],
  owners: ["SA", "OK", "LM", "FN", "YH", "RB"],
  person: "SA",
} as const;

/** The code of a piece of work, as the product writes it. */
export function codeOf(index: number): string {
  return `PRM-${index + 1}`;
}
