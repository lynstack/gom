"use client";

import { AS_WRITTEN, shownColumns } from "./shown-columns.ts";
import type { RefObject } from "react";
import type { ShownColumns } from "./shown-columns.ts";
import type { TableInput } from "./data-table-props.ts";
import { useMemo } from "react";
import { usePinRoom } from "./use-pin-room.ts";
import { useSteadyColumns } from "./use-steady-columns.ts";

/**
 * The columns as they are shown. They stay the same object while a width
 * changes, which the table alone holds: so no row is drawn again for it.
 */
function useShownColumns<Row, Filters extends object>(
  props: TableInput<Row, Filters>,
  viewport: RefObject<HTMLDivElement | null>,
): ShownColumns<Row> {
  const room = usePinRoom(props, viewport);
  const { columns, layout = AS_WRITTEN } = props;
  const { hidden, pinned } = layout;
  const actions = props.rowActions !== undefined;
  const filled = props.onLayoutChange !== undefined;
  const select = props.selected !== undefined;
  useSteadyColumns(columns);
  return useMemo(
    () =>
      shownColumns(
        columns,
        { hidden, pinned },
        { actions, filled, room, select },
      ),
    [actions, columns, filled, hidden, pinned, room, select],
  );
}

export { useShownColumns };
