/**
 * The answer that a server would give to a query, for rows that the app
 * holds whole: searched, filtered, sorted, and one page of them.
 */
import type { DataTableColumn, DataTableValue } from "./column.ts";
import type { DataTableMatch, DataTableQuery, DataTableSort } from "./query.ts";
import { firstRowOf, sameMatch, valuesOf } from "./query.ts";
import { searched, wordsOf } from "#src/text-match/text-match.ts";
import type { DataTableSelection } from "./selection.ts";
import { selectedIn } from "./selection.ts";

/** One page of the rows that match a query, and how many match in all. */
interface DataTableAnswer<Row> {
  readonly rows: readonly Row[];
  readonly rowCount: number;
}

/** Some of the app's rows, each by its place in their array. */
type Places = readonly number[];

/** What was worked out for the rows of one array, each part until the query asks for another. */
interface Kept {
  readonly columns: unknown;
  /** The places of every row, in the order of `sort`. */
  order?: { readonly places: Places; readonly sort: DataTableSort | undefined };
  /** What is searched of each row. */
  texts?: readonly string[];
  /** The places of the rows that match, in their order. */
  found?: {
    readonly match: DataTableMatch;
    readonly order: Places;
    readonly places: Places;
  };
}

/** What was worked out for each array of rows, for as long as the app holds it. */
const keptOf = new WeakMap<object, Kept>();

/**
 * The order of words: the Vietnamese one, which puts `ă` after `a` and
 * `đ` after `d`, and is that of English for words with no mark. Numbers
 * inside words are ordered as numbers.
 */
const COLLATOR = new Intl.Collator("vi", { numeric: true });

/** What turns an order around. */
const BACKWARD = -1;

/** Whether a cell holds nothing to sort by. */
function isEmpty(value: DataTableValue): value is "" | null | undefined {
  return (
    value === undefined || value === null || value === "" || Number.isNaN(value)
  );
}

/** Which of two values comes first, from the least: below 0 for `one`. */
function compareValues(one: number | string, other: number | string): number {
  return typeof one === "number" && typeof other === "number"
    ? one - other
    : COLLATOR.compare(String(one), String(other));
}

/** Which of two cells comes first, the way that `sign` says. One that holds nothing comes last, both ways. */
function compareCells(
  one: DataTableValue,
  other: DataTableValue,
  sign: number,
): number {
  if (isEmpty(one) || isEmpty(other)) {
    return Number(isEmpty(one)) - Number(isEmpty(other));
  }
  return sign * compareValues(one, other);
}

/** The place of each of `rows`, as `sort` orders them. Equal rows keep the order of the array. */
function sortedPlaces<Row>(
  rows: readonly Row[],
  columns: readonly DataTableColumn<Row>[],
  sort: DataTableSort | undefined,
): Places {
  const places = rows.map((_row: Row, at: number) => at);
  const column = columns.find(
    (one: DataTableColumn<Row>) => one.id === sort?.column,
  );
  if (column === undefined) {
    return places;
  }
  const sign = sort?.direction === "descending" ? BACKWARD : 1;
  const values = rows.map((row: Row) => column.value(row));
  places.sort(
    (one: number, other: number) =>
      compareCells(values[one], values[other], sign) || one - other,
  );
  return places;
}

/** What is searched of each row: the values of the columns that are searched, each on a line of its own. */
function searchedTexts<Row>(
  rows: readonly Row[],
  columns: readonly DataTableColumn<Row>[],
): readonly string[] {
  const looked = columns.filter(
    (column: DataTableColumn<Row>) => column.searchable === true,
  );
  return rows.map((row: Row) =>
    searched(
      looked
        .map((column: DataTableColumn<Row>) => column.value(row) ?? "")
        .join("\n"),
    ),
  );
}

/** What tells whether a row passes each of `filters`: a filter that no column takes is an error of the app. */
function passesOf<Row>(
  columns: readonly DataTableColumn<Row>[],
  filters: object,
): (row: Row) => boolean {
  const tests = [...valuesOf(filters)].map(
    ([name, value]: readonly [string, unknown]) => {
      const filter = columns.find(
        (column: DataTableColumn<Row>) => column.id === name,
      )?.filter;
      if (filter === undefined) {
        throw new Error(
          `Gốm: queryRows found no column "${name}" with a filter. Give the column of that id a filter, or take the value out of the filters of the query.`,
        );
      }
      return (row: Row): boolean =>
        Boolean(Reflect.apply(filter, undefined, [row, value]));
    },
  );
  return (row: Row): boolean =>
    tests.every((passes: (one: Row) => boolean) => passes(row));
}

/** What is kept for `rows`, which starts again when the columns are others. */
function keptFor(rows: object, columns: unknown): Kept {
  const kept = keptOf.get(rows);
  if (kept !== undefined && kept.columns === columns) {
    return kept;
  }
  const fresh: Kept = { columns };
  keptOf.set(rows, fresh);
  return fresh;
}

/** The places of `rows` in the order of `sort`, kept while neither changes. */
function orderFor<Row>(
  rows: readonly Row[],
  columns: readonly DataTableColumn<Row>[],
  sort: DataTableSort | undefined,
): Places {
  const kept = keptFor(rows, columns);
  const { order } = kept;
  if (
    order !== undefined &&
    order.sort?.column === sort?.column &&
    order.sort?.direction === sort?.direction
  ) {
    return order.places;
  }
  const places = sortedPlaces(rows, columns, sort);
  kept.order = { places, sort };
  return places;
}

/** What tells whether the row at a place holds each word that is looked for. */
function holdsOf<Row>(
  rows: readonly Row[],
  columns: readonly DataTableColumn<Row>[],
  search: string,
): (place: number) => boolean {
  const words = wordsOf(search);
  if (words.length === 0) {
    return (): boolean => true;
  }
  const kept = keptFor(rows, columns);
  kept.texts ??= searchedTexts(rows, columns);
  const { texts } = kept;
  return (place: number): boolean =>
    words.every((word: string) => texts[place]?.includes(word) === true);
}

/** The places of the rows that `query` finds, in its order, kept while it finds the same. */
function placesFor<Row>(
  rows: readonly Row[],
  columns: readonly DataTableColumn<Row>[],
  query: DataTableMatch & Pick<DataTableQuery, "sort">,
): Places {
  const order = orderFor(rows, columns, query.sort);
  const kept = keptFor(rows, columns);
  if (kept.found?.order === order && sameMatch(kept.found.match, query)) {
    return kept.found.places;
  }
  const match = { filters: query.filters, search: query.search };
  const holds = holdsOf(rows, columns, query.search);
  const passes = passesOf(columns, query.filters);
  const places = order.filter((place: number) => {
    const row = rows[place];
    return row !== undefined && holds(place) && passes(row);
  });
  kept.found = { match, order, places };
  return places;
}

/** The rows at `places`. */
function rowsAt<Row>(rows: readonly Row[], places: Places): readonly Row[] {
  return Array.from(places, (place: number) => rows[place]).filter(
    (row: Row | undefined) => row !== undefined,
  );
}

/**
 * One page of `rows`, and how many match in all, as a server would answer
 * `query`. Each word typed must be in a column that is `searchable`,
 * whatever its marks and its capitals; a filter is asked of the column of
 * its name; a row whose cell holds nothing comes last, both ways. What it
 * works out is kept while `rows` and `columns` are the same arrays, so
 * keep both out of the render that reads them.
 */
function queryRows<Row, Filters extends object>(
  rows: readonly Row[],
  columns: readonly DataTableColumn<Row>[],
  query: DataTableQuery<Filters>,
): DataTableAnswer<Row> {
  const places = placesFor(rows, columns, query);
  const first = firstRowOf(query);
  return {
    rowCount: places.length,
    rows: rowsAt(rows, places.slice(first, first + query.pageSize)),
  };
}

/** What `selectedRows` finds the rows by: the selection, the columns that filter, and the id of a row. */
interface DataTableSelected<Row, Filters extends object> {
  readonly columns: readonly DataTableColumn<Row>[];
  /** The id of a row, as the table is given it. */
  readonly rowId: (row: Row) => string;
  readonly selection: DataTableSelection<Filters>;
}

/** The rows that a selection stands for, of `rows` that the app holds whole: all that match but for some, too. */
function selectedRows<Row, Filters extends object>(
  rows: readonly Row[],
  selected: DataTableSelected<Row, Filters>,
): readonly Row[] {
  const { columns, rowId, selection } = selected;
  const isSelected = selectedIn(selection);
  const among =
    selection.kind === "rows"
      ? rows
      : rowsAt(rows, placesFor(rows, columns, selection.match));
  return among.filter((row: Row) => isSelected(rowId(row)));
}

export { queryRows, selectedRows };
export type { DataTableAnswer, DataTableSelected };
