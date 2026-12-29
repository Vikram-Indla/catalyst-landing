/** How far a piece of work is. */
export type WorkState = "done" | "doing" | "todo";

/** The goal's measure over some months: the plan runs straight from the first figure to the target. */
export interface TrendContent {
  readonly months: readonly string[];
  readonly actual: readonly number[];
  readonly target: number;
}

/** Everything the product screen says. */
export interface WindowContent {
  readonly label: string;
  readonly search: string;
  readonly create: string;
  readonly person: string;
  readonly hub: string;
  readonly areas: readonly string[];
  readonly menu: readonly string[];
  readonly current: string;
  readonly title: string;
  readonly status: string;
  readonly facts: readonly { readonly name: string; readonly value: string }[];
  readonly measure: string;
  readonly figures: readonly { readonly name: string; readonly value: number }[];
  readonly legend: { readonly actual: string; readonly plan: string };
  readonly trend: TrendContent;
  readonly work: string;
  readonly progress: { readonly label: string; readonly share: number };
  readonly pieces: readonly {
    readonly code: string;
    readonly name: string;
    readonly state: WorkState;
    readonly stateName: string;
    readonly owner: string;
  }[];
}
