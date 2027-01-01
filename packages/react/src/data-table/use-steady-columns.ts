"use client";

import { useEffect, useRef } from "react";
import { warnInDevelopment } from "#src/shared/dev-warning.ts";

/** How many draws in a row with other columns mean that the app makes them on each. */
const TOO_MANY = 5;

/** Warns whoever builds the app of columns that are made again on each draw, which draws every row again. */
function useSteadyColumns(columns: readonly unknown[]): void {
  const last = useRef(columns);
  const changes = useRef(0);
  useEffect(() => {
    changes.current = last.current === columns ? 0 : changes.current + 1;
    last.current = columns;
    if (changes.current === TOO_MANY) {
      warnInDevelopment(
        "A data table was given a new array of `columns` on each render, so it draws every row again. Keep the array outside the component, or in `useMemo`.",
      );
    }
  });
}

export { useSteadyColumns };
