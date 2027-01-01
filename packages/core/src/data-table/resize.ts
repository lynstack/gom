/**
 * The widths of the columns on the page: read from the header, changed
 * while an edge is dragged, and fitted to the words of a column. The
 * table holds them as custom properties, so that no row is drawn again.
 */
import { widthProperty, widthWithin } from "./layout.ts";
import type { PlacedColumn } from "./layout.ts";

/** The custom property that holds the width of the empty column, which takes what the others leave. */
const FILLER = "--filler";

/** What stands beside the words of a cell, in px: its room at both sides, and a little for what rounds. */
const BESIDE_WORDS = 30;

/** What stands beside the name of a column in its header, in px: its room, its arrow and its menu. */
const BESIDE_NAME = 80;

/** What turns a way around. */
const BACKWARD = -1;

/** The header of the column at `index`, which carries its place in `data-column`. */
function headOf(table: Element, index: number): Element | null {
  return table.querySelector(`thead [data-column="${index}"]`);
}

/** Writes `styles` on `table` itself: each property, or none for an empty value. */
function setStyles(table: Element, styles: ReadonlyMap<string, string>): void {
  if (table instanceof HTMLElement) {
    for (const [property, value] of styles) {
      table.style.setProperty(property, value);
    }
  }
}

/** What `table` itself has written for each of `properties`. */
function stylesOf(
  table: Element,
  properties: readonly string[],
): ReadonlyMap<string, string> {
  return new Map(
    properties.map((property: string) => [
      property,
      table instanceof HTMLElement
        ? table.style.getPropertyValue(property)
        : "",
    ]),
  );
}

/** The width of each of `columns` as it stands on the page, in px, by its place. */
function widthsOnPage(
  table: Element,
  columns: readonly PlacedColumn[],
): ReadonlyMap<number, number> {
  return new Map(
    columns.map(({ index }: PlacedColumn) => [
      index,
      Math.floor(headOf(table, index)?.getBoundingClientRect().width ?? 0),
    ]),
  );
}

/** How wide what `element` holds is, in px: nothing for no element. */
function contentWidth(element: Element | null | undefined): number {
  if (!element) {
    return 0;
  }
  const range = document.createRange();
  range.selectNodeContents(element);
  return range.getBoundingClientRect().width;
}

/**
 * The width that fits the name of the column at `index`, and the words of
 * the rows that are on the page, each on one line.
 */
function fittedWidth(table: Element, index: number): number {
  const name = headOf(table, index)?.querySelector("[data-part=head-text]");
  const cells = table.querySelectorAll(`tbody [data-column="${index}"]`);
  setStyles(table, new Map([["white-space", "nowrap"]]));
  const widths = [
    contentWidth(name) + BESIDE_NAME,
    ...Array.from(cells, (cell: Element) => contentWidth(cell) + BESIDE_WORDS),
  ];
  setStyles(table, new Map([["white-space", ""]]));
  return widthWithin(Math.ceil(Math.max(...widths)));
}

/** What a drag of an edge starts from. */
interface Resized {
  /** The shown columns. */
  readonly columns: readonly PlacedColumn[];
  /** The column whose edge is dragged. */
  readonly column: PlacedColumn;
}

/** A drag of an edge, until it ends. */
interface ResizeDrag {
  /** Moves the edge to `by` px on the right of where it was. */
  readonly move: (by: number) => void;
  /** Ends the drag and puts the table back as its app drew it: it gives the width that the column had last. */
  readonly stop: () => number;
}

/** Which way an edge moves to widen its column: 1 to the right. */
function widerWay(table: Element, column: PlacedColumn): number {
  const inText = column.side === "end" ? BACKWARD : 1;
  const rtl = getComputedStyle(table).direction === "rtl";
  return rtl ? -inText : inText;
}

/**
 * Starts to drag the edge of a column. The others are held where they
 * stand, and the empty column takes what is left, so that one edge moves.
 */
function startResize(table: Element, resized: Resized): ResizeDrag {
  const { index } = resized.column;
  const widths = widthsOnPage(table, resized.columns);
  const held = new Map([
    [FILLER, "auto"],
    ...Array.from(
      widths,
      ([at, width]: readonly [number, number]) =>
        [widthProperty(at), `${width}px`] as const,
    ),
  ]);
  const before = stylesOf(table, [...held.keys()]);
  const from = widths.get(index) ?? 0;
  const way = widerWay(table, resized.column);
  let width = from;
  return {
    move: (by: number): void => {
      width = widthWithin(from + way * by);
      setStyles(table, held.set(widthProperty(index), `${width}px`));
    },
    stop: (): number => {
      setStyles(table, before);
      return width;
    },
  };
}

export { FILLER, fittedWidth, startResize, widthsOnPage };
export type { ResizeDrag, Resized };
