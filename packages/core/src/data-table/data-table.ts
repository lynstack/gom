import { CELL, CELL_SIZES, HEAD, LIST_ROW, ROW } from "./cell-parts.ts";
import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import type { DataTablePart } from "./part-names.ts";
import { LINE } from "#src/parts/field-parts.ts";
import { sva } from "@lynstack/class-recipe";

/** The height of a row on one line: 37 or 45 px. */
type DataTableSize = "sm" | "md";

/** What the table becomes under 640 px of its own width: a list, or a table that scrolls with its title in sight. */
type DataTableNarrow = "list" | "scroll";

/** The options of the data table recipe. */
interface DataTableRecipeProps {
  /**
   * The height of a row: 37 or 45 px.
   *
   * @default "md"
   */
  readonly size?: DataTableSize | undefined;
  /**
   * What the table becomes under 640 px of its own width.
   *
   * @default "list"
   */
  readonly narrow?: DataTableNarrow | undefined;
  /**
   * Whether the rows scroll in a viewport 560 px tall, which holds only
   * those in sight.
   *
   * @default false
   */
  readonly virtual?: boolean | undefined;
  /** Classes added to a part, for what the recipe does not set: on `root`, margin and width. */
  readonly classNames?: SlotClasses<DataTablePart> | undefined;
}

/** What appears only once its wait is felt, 200 ms. */
const LATE = "animate-data-table-late";

/** A button in the header: on the fill of the header, its ring at its edge. */
const HEAD_BUTTON =
  "cursor-pointer items-center rounded-sm hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring [transition:background-color_150ms,color_150ms,opacity_150ms] pointer-coarse:-my-3 pointer-coarse:min-h-11";

/** The focus is brought into sight clear of the header over the rows and of the bar under them. */
const CLEAR_OF_BARS =
  "[&_:is(a,button,input)]:scroll-mt-12 [&_:is(a,button,input)]:scroll-mb-19";

/**
 * The class names of each part of a data table. The root is a container,
 * `table`, whose own width decides between the table and the list, and a
 * named group, `group/table`, which says in `data-selectable`,
 * `data-actions` and `data-arranged` whether the rows are selected, have
 * actions, and whether the columns are arranged. The widths of the
 * columns are custom properties of the `table`.
 */
const dataTableRecipe: SlotRecipe<DataTablePart, DataTableRecipeProps> = sva({
  base: {
    // What went wrong with an answer, over the rows of the last one.
    banner: "px-4 pb-3",
    body: CLEAR_OF_BARS,
    bone: "block h-5 group-data-numeric/cell:ms-auto @max-[40rem]/table:min-w-16",
    busyLine: `pointer-events-none absolute inset-x-0 top-0 z-4 h-4 overflow-hidden ${LATE} before:absolute before:inset-x-0 before:top-0 before:h-0.75 before:animate-data-table-busy before:bg-linear-to-r before:from-transparent before:via-primary before:to-transparent motion-reduce:before:via-none motion-reduce:before:from-primary motion-reduce:before:to-primary`,
    cell: `group/cell ${CELL.base}`,
    // The box is 2 px lower than what it stands beside, for the words of a
    // checkbox: here it is level with the row.
    check:
      "group relative flex w-12 cursor-pointer items-center justify-center pb-0.5 in-[thead]:h-9.5",
    columnTrigger: `${HEAD_BUTTON} -me-1 flex size-6 shrink-0 justify-center opacity-0 group-hover/head:opacity-100 focus-visible:opacity-100 aria-expanded:bg-accent aria-expanded:text-accent-foreground aria-expanded:opacity-100 @max-[40rem]/table:hidden pointer-coarse:w-8 pointer-coarse:opacity-100`,
    columnsReset: "-mx-1 mt-3 border-t border-border pt-2",
    columnsText: "@max-[40rem]/table:sr-only",
    count:
      "min-w-4.5 rounded-full bg-primary px-1.5 text-center text-xs/4.5 text-primary-foreground tabular-nums",
    cursorPages: "ms-auto flex items-center gap-1 text-sm tabular-nums",
    footer:
      "flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 text-sm @max-[40rem]/table:justify-center",
    frame: "group/frame relative min-w-0",
    head: `${HEAD.base} ${HEAD.wide}`,
    headContent:
      "flex min-w-0 items-center gap-0.5 group-data-arranged/table:justify-between group-data-numeric/head:flex-row-reverse",
    headText: "min-w-0 truncate",
    header: "group/header",
    hiddenInput: "absolute inset-0 m-0 size-full cursor-pointer opacity-0",
    more: "flex items-center justify-center gap-3 text-muted-foreground",
    narrowSort: "me-auto hidden min-w-0 @max-[40rem]/table:block",
    // As wide as what shows of the table, however far it scrolls.
    notice:
      "sticky start-0 flex w-[100cqw] flex-col items-center gap-3 px-4 py-14 text-center text-sm text-muted-foreground",
    noticeCell: "p-0 @max-[40rem]/table:block",
    noticeTitle: "text-base font-semibold text-foreground",
    pageSize: "flex",
    pages:
      "min-w-0 flex-1 justify-end @max-[40rem]/table:flex-auto @max-[40rem]/table:basis-full @max-[40rem]/table:justify-center",
    range:
      "inline-flex min-h-8 items-center gap-2 text-muted-foreground tabular-nums",
    rangeBusy: `inline-flex ${LATE}`,
    resizeHandle:
      "absolute inset-y-0 w-2.5 cursor-col-resize touch-none select-none after:absolute after:inset-y-3 after:w-px after:bg-input after:opacity-0 after:[transition:opacity_150ms] group-hover/header:after:opacity-100 hover:after:inset-y-0 hover:after:w-0.5 hover:after:bg-primary data-dragged:after:inset-y-0 data-dragged:after:w-0.5 data-dragged:after:bg-primary data-dragged:after:opacity-100 data-[side=end]:end-0 data-[side=end]:after:end-0 data-[side=start]:start-0 data-[side=start]:after:start-0 @max-[40rem]/table:hidden pointer-coarse:w-5 pointer-coarse:after:opacity-100",
    root: "group/table @container/table flex w-full min-w-0 flex-col rounded-2xl border border-border bg-card text-card-foreground",
    row: ROW,
    search:
      "relative me-auto max-w-80 min-w-55 flex-1 @max-[40rem]/table:max-w-none @max-[40rem]/table:basis-full",
    searchBusy: `pointer-events-none absolute end-8 inset-y-0 flex items-center text-muted-foreground ${LATE}`,
    searchIcon:
      "pointer-events-none absolute start-3 inset-y-0 my-auto size-4 text-muted-foreground",
    // A fill instead of an edge: the sign and the words in it say what it is.
    searchInput: `w-full rounded-md border border-transparent bg-muted py-1.25 ps-9 pe-3 text-sm/6 text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring pointer-coarse:py-1.75 pointer-coarse:text-base/7 ${LINE}`,
    selection:
      "sticky bottom-3 z-5 mx-3 mb-3 flex min-w-0 items-center gap-1.5 rounded-xl border border-border bg-popover px-2 py-1.75 text-sm text-popover-foreground shadow-lg @max-[21rem]/table:flex-wrap",
    selectionActions:
      "ms-auto flex gap-1 @max-[21rem]/table:basis-full @max-[21rem]/table:justify-end",
    selectionPage: "hidden @max-[40rem]/table:inline-flex",
    selectionText:
      "flex min-w-0 flex-1 items-center gap-x-2 font-semibold tabular-nums @max-[40rem]/table:flex-col @max-[40rem]/table:items-start",
    sortIcon:
      "h-4 w-3 shrink-0 group-not-data-active/sort:opacity-0 group-hover/sort:opacity-100 group-focus-visible/sort:opacity-100 pointer-coarse:opacity-100",
    sortTrigger: `group/sort ${HEAD_BUTTON} -mx-2 inline-flex min-w-0 gap-1 px-2 py-1.5 group-data-numeric/head:flex-row-reverse data-active:font-semibold data-active:text-foreground`,
    spacer: "",
    table: "w-full table-fixed border-separate border-spacing-0 text-sm",
    toolbar: "flex flex-wrap items-center gap-2 px-4 py-3",
    viewport:
      "group/viewport relative isolate min-w-0 border-y border-border group-last/frame:rounded-b-2xl group-last/frame:border-b-0 focus-visible:outline-2 focus-visible:outline-ring",
  },
  compoundVariants: [
    {
      classNames: { cell: CELL_SIZES.md.list },
      variants: { narrow: "list", size: "md" },
    },
    {
      classNames: { cell: CELL_SIZES.md.scroll },
      variants: { narrow: "scroll", size: "md" },
    },
    {
      classNames: { cell: CELL_SIZES.sm.list },
      variants: { narrow: "list", size: "sm" },
    },
    {
      classNames: { cell: CELL_SIZES.sm.scroll },
      variants: { narrow: "scroll", size: "sm" },
    },
  ],
  defaultVariants: { narrow: "list", size: "md", virtual: false },
  slots: [
    "root",
    "toolbar",
    "search",
    "searchIcon",
    "searchInput",
    "searchBusy",
    "banner",
    "narrowSort",
    "columnsText",
    "count",
    "columnsReset",
    "frame",
    "busyLine",
    "viewport",
    "table",
    "header",
    "body",
    "head",
    "headContent",
    "sortTrigger",
    "headText",
    "sortIcon",
    "columnTrigger",
    "resizeHandle",
    "row",
    "cell",
    "check",
    "hiddenInput",
    "bone",
    "filler",
    "noticeCell",
    "notice",
    "noticeTitle",
    "spacer",
    "more",
    "footer",
    "range",
    "rangeBusy",
    "pageSize",
    "pages",
    "cursorPages",
    "selection",
    "selectionText",
    "selectionPage",
    "selectionActions",
  ],
  variants: {
    narrow: {
      list: {
        body: "@max-[40rem]/table:block",
        cell: `${CELL.list} ${CELL.listWide}`,
        filler: "@max-[40rem]/table:hidden",
        header: "@max-[40rem]/table:hidden",
        row: LIST_ROW,
        spacer: "@max-[40rem]/table:block",
        table:
          "@max-[40rem]/table:block @min-[40rem]/table:min-w-(--least-width)",
      },
      scroll: {
        cell: CELL.scroll,
        head: HEAD.scroll,
        table: "min-w-(--least-width)",
      },
    },
    size: {
      md: { check: "in-[tbody]:h-11" },
      sm: {
        check:
          "in-[tbody]:h-9 in-[tbody]:@max-[40rem]/table:h-11 in-[tbody]:pointer-coarse:h-11",
      },
    },
    virtual: {
      false: { frame: "grid", viewport: "overflow-x-auto" },
      // The rows that come into sight are measured, which keeps the place:
      // the browser must not keep it too.
      // It is 560 px tall, or fills a root that the app gives a height.
      true: {
        frame: "flex min-h-0 flex-[1_1_35rem] flex-col",
        viewport: "min-h-0 flex-1 overflow-auto [overflow-anchor:none]",
      },
    },
  },
});

export { dataTableRecipe };
export type { DataTableNarrow, DataTableRecipeProps, DataTableSize };
export type {
  DataTableColumn,
  DataTableColumnSort,
  DataTableDirection,
  DataTableNarrowPlace,
  DataTableSide,
  DataTableValue,
} from "./column.ts";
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
} from "./layout.ts";
export type {
  DataTableLayout,
  DataTablePins,
  PinRoom,
  PlacedColumn,
} from "./layout.ts";
export type { DataTablePart } from "./part-names.ts";
export { queryRows, selectedRows } from "./query-rows.ts";
export type { DataTableAnswer, DataTableSelected } from "./query-rows.ts";
export { changeQuery, firstRowOf, sameMatch, withPageSize } from "./query.ts";
export type {
  DataTableMatch,
  DataTableQuery,
  DataTableQueryChange,
  DataTableSort,
} from "./query.ts";
export { FILLER, fittedWidth, startResize, widthsOnPage } from "./resize.ts";
export type { ResizeDrag, Resized } from "./resize.ts";
export {
  NOTHING_SELECTED,
  countSelected,
  idsBetween,
  selectMatching,
  selectRows,
  selectedIn,
  selectionUnder,
} from "./selection.ts";
export type {
  DataTableSelectedMatching,
  DataTableSelectedRows,
  DataTableSelection,
} from "./selection.ts";
export { watchSides } from "./sides.ts";
