/**
 * Which rows are selected, as plain data: by their ids, or as every row
 * that matches a search and its filters, which no table holds.
 */
import type { DataTableMatch } from "./query.ts";
import { sameMatch } from "./query.ts";

/** Rows selected one by one, on any page. */
interface DataTableSelectedRows {
  readonly kind: "rows";
  /** The id of each row. */
  readonly ids: readonly string[];
}

/** Every row that matches, on pages that were never opened too. */
interface DataTableSelectedMatching<Filters extends object> {
  readonly kind: "matching";
  /** The search and the filters that the rows match: what a server finds them by. */
  readonly match: DataTableMatch<Filters>;
  /** The ids of the rows that the user left out. */
  readonly except: readonly string[];
}

/** Which rows are selected: some by their ids, or all that match but for some. */
type DataTableSelection<Filters extends object = object> =
  DataTableSelectedMatching<Filters> | DataTableSelectedRows;

/** No row is selected: what a selection starts from, and goes back to. */
const NOTHING_SELECTED: DataTableSelectedRows = { ids: [], kind: "rows" };

/** `ids` with the ids of `changed`, or without them, each once. */
function withIds(
  ids: readonly string[],
  changed: readonly string[],
  added: boolean,
): readonly string[] {
  const now = new Set(ids);
  for (const id of changed) {
    if (added) {
      now.add(id);
    } else {
      now.delete(id);
    }
  }
  return [...now];
}

/**
 * What `selection` holds while the table shows the rows of `match`:
 * every row that matches belongs to the search and the filters it was
 * chosen under, so under others nothing is selected.
 */
function selectionUnder<Filters extends object>(
  selection: DataTableSelection<Filters>,
  match: DataTableMatch<Filters>,
): DataTableSelection<Filters> {
  return selection.kind === "rows" || sameMatch(selection.match, match)
    ? selection
    : NOTHING_SELECTED;
}

/** `selection` once the user has selected the rows of `ids`, or cleared them. */
function selectRows<Filters extends object>(
  selection: DataTableSelection<Filters>,
  ids: readonly string[],
  selected: boolean,
): DataTableSelection<Filters> {
  return selection.kind === "rows"
    ? { ids: withIds(selection.ids, ids, selected), kind: "rows" }
    : { ...selection, except: withIds(selection.except, ids, !selected) };
}

/** Every row that matches `match`. */
function selectMatching<Filters extends object>(
  match: DataTableMatch<Filters>,
): DataTableSelectedMatching<Filters> {
  return {
    except: [],
    kind: "matching",
    match: { filters: match.filters, search: match.search },
  };
}

/** How many rows are selected, of `rowCount` that match: nothing where the server does not say how many there are. */
function countSelected(
  selection: DataTableSelection,
  rowCount: number | undefined,
): number | undefined {
  if (selection.kind === "rows") {
    return selection.ids.length;
  }
  return rowCount === undefined
    ? undefined
    : Math.max(rowCount - selection.except.length, 0);
}

/** What tells whether the row of an id is selected. */
function selectedIn(selection: DataTableSelection): (id: string) => boolean {
  const byId = selection.kind === "rows";
  const named = new Set(byId ? selection.ids : selection.except);
  return (id: string): boolean => named.has(id) === byId;
}

/** What `indexOf` says of what is not there. */
const ABSENT = -1;

/** The ids from `from` to `to`, in the order of `ids`, whichever comes first: `to` alone where `from` is not among them. */
function idsBetween(
  ids: readonly string[],
  from: string | undefined,
  to: string,
): readonly string[] {
  const start = from === undefined ? ABSENT : ids.indexOf(from);
  const end = ids.indexOf(to);
  return start === ABSENT || end === ABSENT
    ? [to]
    : ids.slice(Math.min(start, end), Math.max(start, end) + 1);
}

export {
  NOTHING_SELECTED,
  countSelected,
  idsBetween,
  selectMatching,
  selectRows,
  selectedIn,
  selectionUnder,
};
export type {
  DataTableSelectedMatching,
  DataTableSelectedRows,
  DataTableSelection,
};
