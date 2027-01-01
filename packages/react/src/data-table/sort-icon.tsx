import type { DataTableDirection } from "@lynstack/gom-core/data-table";
import type { ReactNode } from "react";

/** The arrow of each order, and both heads of one where there is none yet. */
const SHAPES = {
  ascending: "M6 13V3M2.5 6.5 6 3l3.5 3.5",
  descending: "M6 3v10M2.5 9.5 6 13l3.5-3.5",
  none: "m3 6 3-3 3 3M3 10l3 3 3-3",
} as const;

/** The order of a column, as an arrow: a shape, which the button or `aria-sort` says. */
function SortIcon(props: {
  readonly className: string;
  readonly direction: DataTableDirection | undefined;
}): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className={props.className}
      data-part="sort-icon"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 12 16"
    >
      <path d={SHAPES[props.direction ?? "none"]} />
    </svg>
  );
}

export { SortIcon };
