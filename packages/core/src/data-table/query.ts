/**
 * What a data table asks for, as one plain object: an app hands it to its
 * server, keeps it in an address, or gives it to `queryRows`.
 */
import type { DataTableDirection } from "./column.ts";

/** The column that the rows are sorted by, and the way. */
interface DataTableSort {
  /** The id of the column. */
  readonly column: string;
  readonly direction: DataTableDirection;
}

/** What a data table asks for: which rows, in which order, and which page of them. */
interface DataTableQuery<Filters extends object = object> {
  /** What the user typed, without the spaces around it. Empty when they look for nothing. */
  readonly search: string;
  /** The values of the app's own filters, by the name of each. One that is `undefined` filters nothing. */
  readonly filters: Filters;
  /** The order of the rows. Left out, it is the server's own. */
  readonly sort?: DataTableSort | undefined;
  /** The page, from 1. */
  readonly page: number;
  /** How many rows a page has. */
  readonly pageSize: number;
  /** Where the page starts, as the server named it, where the pages have cursors. Nothing on the first page. */
  readonly cursor?: string | undefined;
}

/** The part of a query that says which rows match, whatever their order and their page. */
type DataTableMatch<Filters extends object = object> = Pick<
  DataTableQuery<Filters>,
  "filters" | "search"
>;

/** What may change which rows match or their order: a change of any starts again from the first page. */
type DataTableQueryChange<Filters extends object> = Partial<
  Pick<DataTableQuery<Filters>, "filters" | "search" | "sort">
>;

/** Whether two values of a filter are the same: one value, or lists of the same values in the same order. */
function sameValue(one: unknown, other: unknown): boolean {
  if (Array.isArray(one) && Array.isArray(other)) {
    return (
      one.length === other.length &&
      one.every((value: unknown, at: number) => Object.is(value, other[at]))
    );
  }
  return Object.is(one, other);
}

/** The filters that hold a value, by their names. */
function valuesOf(filters: object): ReadonlyMap<string, unknown> {
  return new Map<string, unknown>(
    Object.entries(filters).filter(
      ([, value]: readonly [string, unknown]) => value !== undefined,
    ),
  );
}

/** Whether `one` and `other` match the same rows: the same search, under the same filters. */
function sameMatch(one: DataTableMatch, other: DataTableMatch): boolean {
  const values = valuesOf(one.filters);
  const others = valuesOf(other.filters);
  return (
    one.search === other.search &&
    values.size === others.size &&
    [...values].every(([name, value]: readonly [string, unknown]) =>
      sameValue(value, others.get(name)),
    )
  );
}

/**
 * `query` with another search, other filters or another order, from the
 * first page: page 3 of other rows is no place that the user chose. An
 * app changes its own filters with it.
 */
function changeQuery<Filters extends object>(
  query: DataTableQuery<Filters>,
  change: DataTableQueryChange<Filters>,
): DataTableQuery<Filters> {
  return { ...query, ...change, cursor: undefined, page: 1 };
}

/** The place of the first row of the page in the whole list, from 0. */
function firstRowOf(query: DataTableQuery): number {
  return (query.page - 1) * query.pageSize;
}

/**
 * `query` with pages of `pageSize` rows, on the page that holds the row
 * that was first. With cursors it starts again: no cursor leads there.
 */
function withPageSize<Filters extends object>(
  query: DataTableQuery<Filters>,
  pageSize: number,
  byCursor: boolean,
): DataTableQuery<Filters> {
  const page = byCursor ? 1 : Math.floor(firstRowOf(query) / pageSize) + 1;
  return { ...query, cursor: undefined, page, pageSize };
}

export { changeQuery, firstRowOf, sameMatch, valuesOf, withPageSize };
export type {
  DataTableMatch,
  DataTableQuery,
  DataTableQueryChange,
  DataTableSort,
};
