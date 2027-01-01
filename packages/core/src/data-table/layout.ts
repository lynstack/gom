/**
 * Which columns a data table shows, how wide, and which stay in sight
 * while the others scroll: what the user chose, over what the columns
 * say. Plain data, with no page.
 */
import type { DataTableColumn, DataTableSide } from "./column.ts";

/** The pinned columns of each side, by their ids, in the order they stand. */
interface DataTablePins {
  readonly start: readonly string[];
  readonly end: readonly string[];
}

/** How the user arranged the columns, which an app can save. `{}` is as the columns say. */
interface DataTableLayout {
  /** The ids of the columns that are hidden. */
  readonly hidden?: readonly string[] | undefined;
  /** The width of each column in px, by its id. */
  readonly widths?: Readonly<Record<string, number>> | undefined;
  /** The columns that stay in sight at each side. */
  readonly pinned?: DataTablePins | undefined;
}

/** What a layout reads of a column. */
type LaidColumn = Pick<
  DataTableColumn<never>,
  "id" | "narrow" | "pin" | "width"
>;

/** A shown column where it stands in the table. */
interface PlacedColumn {
  /** Its place among all the columns of the app, which its width is known by on the page. */
  readonly index: number;
  /** The side it is pinned to, or nothing. */
  readonly side?: DataTableSide | undefined;
  /** How far from that side it stays, as CSS, while it is in sight. Nothing when it scrolls. */
  readonly offset?: string | undefined;
  /** Whether it is the last one that stays, beside those that scroll. */
  readonly edge: boolean;
}

/** How many pinned columns stay in sight at each side. */
type PinRoom = Readonly<Record<DataTableSide, number>>;

/** What stands at the sides of the columns, in px: the checkbox of a row, and the menu of its actions. */
type Beside = Readonly<Record<DataTableSide, number>>;

/** The measures of a table, in px. */
const MEASURES = {
  /** The column that holds the menu of each row. */
  actions: 56,
  /** What is left to scroll beside the pinned columns, at least. */
  leastScroll: 240,
  /** The width under which the table is a list, or scrolls with one column in sight. */
  narrow: 640,
  /** The narrowest that a column becomes: its name cut short, its arrow and its menu. */
  narrowest: 80,
  /** The column that holds the checkbox of each row. */
  select: 48,
  /** What a press of Wider or of Narrower adds or takes. */
  step: 40,
  /** The widest that a column becomes. */
  widest: 800,
  /** A column with no width of its own. */
  width: 150,
} as const;

/** Every pin stays in sight: what is so until the table is measured. */
const ROOMY: PinRoom = { end: Infinity, start: Infinity };

/** `width` as a column takes one: whole, and neither too narrow nor too wide. */
function widthWithin(width: number): number {
  return Math.round(
    Math.min(MEASURES.widest, Math.max(MEASURES.narrowest, width)),
  );
}

/** The width of `column`, in px: the user's, or its own. */
function widthOf(column: LaidColumn, layout: DataTableLayout): number {
  return layout.widths?.[column.id] ?? column.width ?? MEASURES.width;
}

/** The ids of the columns that `picks` picks. */
function idsOf(
  columns: readonly LaidColumn[],
  picks: (column: LaidColumn) => boolean,
): readonly string[] {
  return columns
    .filter((column: LaidColumn) => picks(column))
    .map((column: LaidColumn) => column.id);
}

/** The pinned columns of each side: the user's, or those that the columns say, or the title. */
function pinsOf(
  columns: readonly LaidColumn[],
  layout: DataTableLayout,
): DataTablePins {
  if (layout.pinned !== undefined) {
    return layout.pinned;
  }
  const start = idsOf(columns, (column: LaidColumn) => column.pin === "start");
  const end = idsOf(columns, (column: LaidColumn) => column.pin === "end");
  return start.length + end.length > 0
    ? { end, start }
    : {
        end,
        start: idsOf(
          columns,
          (column: LaidColumn) => column.narrow === "title",
        ),
      };
}

/** `layout` with the column `id` pinned to `side`, innermost, or to none. */
function withPin(
  columns: readonly LaidColumn[],
  layout: DataTableLayout,
  pin: { readonly id: string; readonly side: DataTableSide | undefined },
): DataTableLayout {
  const { end, start } = pinsOf(columns, layout);
  const others = (ids: readonly string[]): readonly string[] =>
    ids.filter((id: string) => id !== pin.id);
  return {
    ...layout,
    pinned: {
      end: pin.side === "end" ? [pin.id, ...others(end)] : others(end),
      start: pin.side === "start" ? [...others(start), pin.id] : others(start),
    },
  };
}

/** Whether the user hid the column `id`. */
function isHidden(layout: DataTableLayout, id: string): boolean {
  return layout.hidden?.includes(id) === true;
}

/** The custom property of the table that holds the width of the column at `index`. */
function widthProperty(index: number): string {
  return `--column-${index}`;
}

/** The sum of `first`, in px, and of the widths of the columns at `indexes`, as CSS. */
function sumOf(first: number, indexes: readonly number[]): string {
  const widths = indexes.map((index: number) => `var(${widthProperty(index)})`);
  return `calc(${[`${first}px`, ...widths].join(" + ")})`;
}

/** The places of the shown columns of `ids`, in their order. */
function placesOf(
  columns: readonly LaidColumn[],
  layout: DataTableLayout,
  ids: readonly string[],
): readonly number[] {
  return ids
    .filter((id: string) => !isHidden(layout, id))
    .map((id: string) =>
      columns.findIndex((column: LaidColumn) => column.id === id),
    )
    .filter((index: number) => index >= 0);
}

/** The columns pinned to the start, from the outermost: the first `room` of them stay. */
function startColumns(
  indexes: readonly number[],
  room: number,
  beside: number,
): readonly PlacedColumn[] {
  return indexes.map((index: number, at: number) => ({
    edge: at === Math.min(room, indexes.length) - 1,
    index,
    offset: at < room ? sumOf(beside, indexes.slice(0, at)) : undefined,
    side: "start",
  }));
}

/** The columns pinned to the end, from the innermost: the last `room` of them stay. */
function endColumns(
  indexes: readonly number[],
  room: number,
  beside: number,
): readonly PlacedColumn[] {
  return indexes.map((index: number, at: number) => {
    const fromEnd = indexes.length - at;
    return {
      edge: fromEnd === Math.min(room, indexes.length),
      index,
      offset:
        fromEnd <= room ? sumOf(beside, indexes.slice(at + 1)) : undefined,
      side: "end",
    };
  });
}

/** The shown columns in the order they stand: those pinned to the start, the others, those pinned to the end. */
function placeColumns(
  columns: readonly LaidColumn[],
  layout: DataTableLayout,
  around: { readonly beside: Beside; readonly room: PinRoom },
): readonly PlacedColumn[] {
  const { beside, room } = around;
  const pins = pinsOf(columns, layout);
  const pinned = new Set([...pins.start, ...pins.end]);
  const rest = idsOf(columns, (column: LaidColumn) => !pinned.has(column.id));
  return [
    ...startColumns(
      placesOf(columns, layout, pins.start),
      room.start,
      beside.start,
    ),
    ...placesOf(columns, layout, rest).map((index: number) => ({
      edge: false,
      index,
    })),
    ...endColumns(placesOf(columns, layout, pins.end), room.end, beside.end),
  ];
}

/** What `findIndex` says of what is not there. */
const ABSENT = -1;

/** How many of `widths` fit in `left`, one after the other. */
function fitting(widths: readonly number[], left: number): number {
  let taken = 0;
  const past = widths.findIndex((width: number) => {
    taken += width;
    return taken > left;
  });
  return past === ABSENT ? widths.length : past;
}

/** The pinned columns of the end from the edge of the table, as those of the start stand. */
function outermostFirst(ids: readonly string[]): readonly string[] {
  return ids.map((_id: string, at: number) => ids[ids.length - 1 - at] ?? "");
}

/**
 * How many pinned columns stay in a table `width` px wide, so that 240 px
 * is left to scroll: past that the innermost scroll with the others, those
 * of the end first. The outermost of the start always stays.
 */
function pinRoomIn(
  width: number,
  columns: readonly LaidColumn[],
  layout: DataTableLayout,
): PinRoom {
  const left =
    width - MEASURES.leastScroll - MEASURES.select - MEASURES.actions;
  const pins = pinsOf(columns, layout);
  const widthsOf = (ids: readonly string[]): readonly number[] =>
    placesOf(columns, layout, ids).flatMap((index: number) => {
      const column = columns[index];
      return column === undefined ? [] : [widthOf(column, layout)];
    });
  const starts = widthsOf(pins.start);
  const start = Math.max(fitting(starts, left), 1);
  const taken = starts
    .slice(0, start)
    .reduce((sum: number, one: number) => sum + one, 0);
  return {
    end: fitting(widthsOf(outermostFirst(pins.end)), left - taken),
    start,
  };
}

export {
  MEASURES,
  ROOMY,
  isHidden,
  pinRoomIn,
  pinsOf,
  placeColumns,
  sumOf,
  widthOf,
  widthProperty,
  widthWithin,
  withPin,
};
export type {
  Beside,
  DataTableLayout,
  DataTablePins,
  LaidColumn,
  PinRoom,
  PlacedColumn,
};
