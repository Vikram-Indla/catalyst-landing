interface Spot {
  readonly x: number;
  readonly y: number;
}

/** The size of the chart of value and effort. */
export const chart = { wide: 5.6, tall: 4.5, x: 0.2, y: 0.05 } as const;

/** Where an idea of this effort and value lies on the chart. */
export function spotOf([effort, value]: readonly [number, number]): Spot {
  return {
    x: chart.x + (effort - 0.5) * chart.wide,
    y: chart.y + (value - 0.5) * chart.tall,
  };
}

/** How far across the scene a stage of the decision is. */
export function stopAt(stage: number): number {
  return (stage - 1.5) * 1.72;
}
