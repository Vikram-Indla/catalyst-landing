import { useEffect, useMemo } from "react";

import { Column } from "./column";

/** A column for one bar of a chart, freed when the bar goes. */
export function useColumn(wide: number, deep: number): Column {
  const column = useMemo(() => new Column(wide, deep), [wide, deep]);
  useEffect(
    () => () => {
      column.geometry.dispose();
    },
    [column],
  );
  return column;
}
