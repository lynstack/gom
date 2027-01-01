/**
 * A part of a data table. Above the rows, `toolbar` holds `search`, where
 * the user types in the `searchInput`, `narrowSort`, the sorting of a narrow table, and
 * `columnsText` and `count`, in the button that picks the columns. `frame`
 * holds `busyLine`, which moves while an answer is on its way, and
 * `viewport`, which scrolls. In the `table`, a `head` holds its
 * `headContent`: a `sortTrigger` with the `headText` and the `sortIcon`,
 * a `columnTrigger`, which opens the menu of the column, and the
 * `resizeHandle`. A `row` holds its `cell`s, a `check` with the native
 * `hiddenInput`, a `bone` while it is awaited, and a `filler`, which takes
 * the width that no column does. `notice`, with its `noticeTitle`, stands
 * in the place of the rows, and `spacer` in that of the rows that are not
 * drawn. Under them `footer` holds the `range`, the `pageSize`, the
 * `pages` and the `cursorPages`, and `selection`, the bar of the selected
 * rows, holds `selectionText` and `selectionActions`.
 */
type DataTablePart =
  | "root"
  | "toolbar"
  | "search"
  | "searchIcon"
  | "searchInput"
  | "searchBusy"
  | "narrowSort"
  | "columnsText"
  | "count"
  | "columnsReset"
  | "banner"
  | "frame"
  | "busyLine"
  | "viewport"
  | "table"
  | "header"
  | "body"
  | "head"
  | "headContent"
  | "sortTrigger"
  | "headText"
  | "sortIcon"
  | "columnTrigger"
  | "resizeHandle"
  | "row"
  | "cell"
  | "check"
  | "hiddenInput"
  | "bone"
  | "filler"
  | "noticeCell"
  | "notice"
  | "noticeTitle"
  | "spacer"
  | "more"
  | "footer"
  | "range"
  | "rangeBusy"
  | "pageSize"
  | "pages"
  | "cursorPages"
  | "selection"
  | "selectionText"
  | "selectionPage"
  | "selectionActions";

export type { DataTablePart };
