"use client";

import type { PlacedColumn } from "@lynstack/gom-core/data-table";
import type { ReactNode } from "react";
import type { ShownColumn } from "./shown-columns.ts";
import type { TableModel } from "./table-model.ts";
import { everyShown } from "./shown-columns.ts";
import { useEdgeDrag } from "./use-edge-drag.ts";

/**
 * The edge of a column, to drag with a pointer. A double press fits the
 * words of the rows. The menu of the column does the same by keyboard and
 * with no dragging, so a screen reader is told nothing of it.
 */
function ResizeHandle<Row, Filters extends object>(props: {
  readonly model: TableModel<Row, Filters>;
  readonly shown: ShownColumn<Row>;
}): ReactNode {
  const { model, shown } = props;
  const drag = useEdgeDrag({
    column: shown.placed,
    columns: everyShown(model.shown).map(
      ({ placed }: ShownColumn<Row>): PlacedColumn => placed,
    ),
    onResize: (width: number) => {
      model.arranging.resize(shown, width);
    },
    table: model.elements.table,
  });
  return (
    <span
      {...drag.handlers}
      aria-hidden="true"
      className={model.classNames.resizeHandle}
      data-dragged={drag.dragged ? true : undefined}
      data-part="resize-handle"
      data-side={shown.placed.side === "end" ? "start" : "end"}
      onDoubleClick={() => {
        model.arranging.fit(shown);
      }}
    />
  );
}

export { ResizeHandle };
