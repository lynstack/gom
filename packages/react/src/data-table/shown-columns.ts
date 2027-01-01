import type {
  DataTableLayout,
  PinRoom,
  PlacedColumn,
} from "@lynstack/gom-core/data-table";
import {
  MEASURES,
  placeColumns,
  sumOf,
  widthOf,
} from "@lynstack/gom-core/data-table";

import type { DataTableColumn } from "./data-table-props.ts";

/** The custom properties that an element holds, for its classes and its cells to read. */
type Properties = Readonly<Record<`--${string}`, string>>;

/** What a cell says of its place, for the classes to read: on a header, on a cell and on its placeholder alike. */
interface CellPlace {
  readonly "data-column"?: number;
  readonly "data-edge"?: string | undefined;
  readonly "data-numeric"?: true | undefined;
  readonly "data-pin"?: string | undefined;
  readonly "data-place": string;
  /** `--stick`, where a pinned cell stays from its side. */
  readonly style?: Properties | undefined;
}

/** A shown column, where it stands, and what each of its cells says of it. */
interface ShownColumn<Row> {
  readonly column: DataTableColumn<Row>;
  readonly place: CellPlace;
  readonly placed: PlacedColumn;
}

/** The columns as they are shown, and what stands beside them. */
interface ShownColumns<Row> {
  /** The place of the menu of each row, or nothing. */
  readonly actions: CellPlace | undefined;
  /** The columns before the empty one, which takes the width that no column does. */
  readonly before: readonly ShownColumn<Row>[];
  /** The columns after it: those pinned to the end. */
  readonly after: readonly ShownColumn<Row>[];
  /** Whether there is an empty column: where the user chooses the widths. */
  readonly filled: boolean;
  /** The place of the checkbox of each row, or nothing. */
  readonly select: CellPlace | undefined;
}

/** The columns as the app wrote them. */
const AS_WRITTEN: DataTableLayout = {};

/** What the cells of a pinned column say of their side, and where they stay. */
function pinOf(placed: PlacedColumn): Partial<CellPlace> {
  const { edge, offset, side } = placed;
  if (offset === undefined || side === undefined) {
    return {};
  }
  return {
    "data-edge": edge ? side : undefined,
    "data-pin": side,
    style: { "--stick": offset },
  };
}

/** The place of a cell beside the columns, which stays at its side: at the edge where no column is pinned there. */
function besideOf(
  kind: "actions" | "select",
  placed: readonly PlacedColumn[],
): CellPlace {
  const side = kind === "select" ? "start" : "end";
  const pinned = placed.some(
    (one: PlacedColumn) => one.side === side && one.offset !== undefined,
  );
  return {
    "data-edge": pinned ? undefined : side,
    "data-pin": side,
    "data-place": kind,
    style: { "--stick": "0px" },
  };
}

/** `placed` with their columns, and what their cells say. */
function withColumns<Row>(
  placed: readonly PlacedColumn[],
  columns: readonly DataTableColumn<Row>[],
): readonly ShownColumn<Row>[] {
  return placed.flatMap((one: PlacedColumn) => {
    const column = columns[one.index];
    return column === undefined
      ? []
      : [
          {
            column,
            place: {
              ...pinOf(one),
              "data-column": one.index,
              "data-numeric": column.numeric === true ? true : undefined,
              "data-place": column.narrow ?? "detail",
            },
            placed: one,
          },
        ];
  });
}

/** What beside the columns makes them stand elsewhere. */
interface Around {
  readonly actions: boolean;
  readonly filled: boolean;
  readonly room: PinRoom;
  readonly select: boolean;
}

/** Whether a column is pinned to the end. */
function atEnd(one: PlacedColumn): boolean {
  return one.side === "end";
}

/** The columns that `layout` shows, where they stand. */
function shownColumns<Row>(
  columns: readonly DataTableColumn<Row>[],
  layout: DataTableLayout,
  around: Around,
): ShownColumns<Row> {
  const placed = placeColumns(columns, layout, {
    beside: {
      end: around.actions ? MEASURES.actions : 0,
      start: around.select ? MEASURES.select : 0,
    },
    room: around.room,
  });
  return {
    actions: around.actions ? besideOf("actions", placed) : undefined,
    after: withColumns(
      placed.filter((one: PlacedColumn) => atEnd(one)),
      columns,
    ),
    before: withColumns(
      placed.filter((one: PlacedColumn) => !atEnd(one)),
      columns,
    ),
    filled: around.filled,
    select: around.select ? besideOf("select", placed) : undefined,
  };
}

/** Every shown column, in order. */
function everyShown<Row>(
  shown: ShownColumns<Row>,
): readonly ShownColumn<Row>[] {
  return [...shown.before, ...shown.after];
}

/** How many cells a row has, for one that goes from edge to edge. */
function cellsInRow<Row>(shown: ShownColumns<Row>): number {
  const beside = [shown.actions, shown.select].filter(
    (place: CellPlace | undefined) => place !== undefined,
  );
  return everyShown(shown).length + beside.length + Number(shown.filled);
}

/**
 * The widths of the columns, which the table holds as custom properties,
 * with the least width that shows them all. Once the user has chosen one,
 * the empty column takes what the others leave, and they keep theirs.
 */
function tableStyle<Row>(
  columns: readonly DataTableColumn<Row>[],
  layout: DataTableLayout | undefined,
  shown: ShownColumns<Row>,
): Properties {
  const beside =
    (shown.select === undefined ? 0 : MEASURES.select) +
    (shown.actions === undefined ? 0 : MEASURES.actions);
  const indexes = everyShown(shown).map(
    (one: ShownColumn<Row>) => one.placed.index,
  );
  const style: Record<`--${string}`, string> = {
    "--filler": layout?.widths === undefined ? "0px" : "auto",
    "--least-width": sumOf(beside, indexes),
  };
  for (const [index, column] of columns.entries()) {
    const width = widthOf(column, layout ?? AS_WRITTEN);
    style[`--column-${index}`] = `${width}px`;
  }
  return style;
}

export { AS_WRITTEN, cellsInRow, everyShown, shownColumns, tableStyle };
export type { CellPlace, Properties, ShownColumn, ShownColumns };
