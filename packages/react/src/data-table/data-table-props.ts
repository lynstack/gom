import type {
  DataTableColumn as CoreColumn,
  DataTableLayout,
  DataTableNarrow,
  DataTableQuery,
  DataTableSelection,
  DataTableSize,
} from "@lynstack/gom-core/data-table";
import type {
  DataTableSharedWords,
  DataTableWords,
} from "./data-table-words.ts";
import type { ReactNode, Ref } from "react";

import type { DataAttributes } from "#src/shared/data-attributes.ts";

/** One column of a data table, whose `cell` gives what React draws. */
type DataTableColumn<Row> = CoreColumn<Row, ReactNode>;

/** The props that a data table and a virtual one both have, without the rules that tie some of them together. */
interface DataTableSharedProps<
  Row,
  Filters extends object,
> extends DataAttributes {
  /** The accessible name of the table, which is not shown: "Orders". */
  readonly label: string;
  /**
   * The columns, in the order they stand. Keep the array out of the
   * component, or in `useMemo`: with a new one on each render every row is
   * drawn again. The table warns of it in development.
   */
  readonly columns: readonly DataTableColumn<Row>[];
  /** The id of a row, which a selection holds. No other row has it. */
  readonly rowId: (row: Row) => string;
  /** The name of a row, by which a screen reader tells its checkbox and its menu from the others. */
  readonly rowName: (row: Row) => string;
  /** What the table asks for. It shows the search, the order and the page of it. */
  readonly query: DataTableQuery<Filters>;
  /**
   * Called once with the next query when the user searches, sorts or
   * turns a page. Set `query` from it, and ask your server for it, or
   * `queryRows`.
   */
  readonly onQueryChange: (query: DataTableQuery<Filters>) => void;
  /**
   * The rows that answer the query. With neither rows nor an error the
   * table is loading, and shows a placeholder for each. While the next
   * answer is on its way, keep the rows of the last one.
   */
  readonly rows: readonly Row[] | undefined;
  /** How many rows match the query in all. `undefined` where the server does not count them. */
  readonly rowCount?: number | undefined;
  /**
   * Whether the next answer is on its way. The rows stay usable, and a
   * line runs over them once it has taken 200 ms.
   *
   * @default false
   */
  readonly busy?: boolean | undefined;
  /** What went wrong, in the words of the app. It stands in place of the rows, or over them where there are some. */
  readonly error?: ReactNode | undefined;
  /** Called when the user presses "Try again" beside the error. Left out, there is no such button. */
  readonly onRetry?: (() => void) | undefined;
  /**
   * Which rows are selected. With it each row has a checkbox. Start from
   * `NOTHING_SELECTED`, and pass it together with `onSelectedChange`.
   */
  readonly selected?: DataTableSelection<Filters> | undefined;
  /** Called with the next selection when the user changes it. Set `selected` from it. */
  readonly onSelectedChange?:
    ((selected: DataTableSelection<Filters>) => void) | undefined;
  /**
   * What the user can select at once: the rows of the `page`, or then
   * every row that matches too, for a server that can act on a search and
   * its filters.
   *
   * @default "page"
   */
  readonly selectAll?: "matching" | "page" | undefined;
  /**
   * The actions of the selected rows, as buttons in a bar that stands
   * under the table while some are. It is given the selection, and how
   * many rows it holds: `undefined` for all that match where the server
   * does not count them.
   */
  readonly bulkActions?:
    | ((
        selection: DataTableSelection<Filters>,
        count: number | undefined,
      ) => ReactNode)
    | undefined;
  /** How the user arranged the columns: hidden ones, widths and pins. `{}` is as the columns say. */
  readonly layout?: DataTableLayout | undefined;
  /**
   * Called with the next layout when the user arranges the columns. Set
   * `layout` from it, and save it if it should last. With it each header
   * has a menu and an edge to drag.
   */
  readonly onLayoutChange?: ((layout: DataTableLayout) => void) | undefined;
  /** Your own controls beside the search field, such as filters. Change their part of the query with `changeQuery`. */
  readonly toolbar?: ReactNode | undefined;
  /** The `MenuItem`s of the menu of a row. Left out, the rows have none. They are drawn when the menu opens. */
  readonly rowActions?: ((row: Row) => ReactNode) | undefined;
  /** What stands in place of the rows when none match, or there are none yet: a few words, and a button that helps. */
  readonly empty: ReactNode;
  /**
   * What the table becomes where it is narrower than 640 px: a `list` of
   * its rows, or a table to `scroll` sideways with its title in sight.
   *
   * @default "list"
   */
  readonly narrow?: DataTableNarrow | undefined;
  /**
   * The height of a row on one line: 37 or 45 px.
   *
   * @default "md"
   */
  readonly size?: DataTableSize | undefined;
  /**
   * Classes for layout only: margin, greatest width, grid placement. The
   * table is as wide as its container.
   */
  readonly className?: string | undefined;
  /** The `id` of the root element. When omitted, it has none. */
  readonly id?: string | undefined;
  /** A ref to the root element, a `<div>`. */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/** The checkboxes need a selection, and who to tell of it. */
type DataTableSelectProps<Filters extends object> =
  | {
      readonly bulkActions?: undefined;
      readonly onSelectedChange?: undefined;
      readonly selected?: undefined;
    }
  | {
      readonly onSelectedChange: (
        selected: DataTableSelection<Filters>,
      ) => void;
      readonly selected: DataTableSelection<Filters>;
    };

/** A layout that the user can change needs both. */
type DataTableArrangeProps =
  | {
      readonly layout: DataTableLayout;
      readonly onLayoutChange: (layout: DataTableLayout) => void;
    }
  | { readonly onLayoutChange?: undefined };

/** Where the pages beside this one start, as a server that pages by cursor names them. */
interface DataTableCursors {
  /** The cursor of the page after. Left out on the last page. */
  readonly next?: string | undefined;
  /** The cursor of the page before. */
  readonly previous?: string | undefined;
}

/** Every prop of a DataTable, without the rules that tie some of them together. */
interface DataTableBaseProps<
  Row,
  Filters extends object,
> extends DataTableSharedProps<Row, Filters> {
  /**
   * The cursors of the pages beside this one, for a server that pages by
   * cursor: `{ next, previous }`, whose `next` is `undefined` on the last
   * page. The table then shows
   * two arrows in place of the numbers of the pages, and hands the cursor
   * back in the `query`.
   */
  readonly pages?: DataTableCursors | undefined;
  /** The page sizes that the user can choose from. Left out, the size stays as the `query` says. */
  readonly pageSizes?: readonly number[] | undefined;
  /** Every word that the table says. */
  readonly words: DataTableWords;
}

/** What a server says of its pages: how many rows there are, which is `undefined` until it has, or the cursors beside this page. */
type DataTablePagesProps =
  | { readonly pages: DataTableCursors }
  | { readonly rowCount: number | undefined };

/** The props of a DataTable: the columns, the query, its answer, and what the user may do with the rows. */
type DataTableProps<Row, Filters extends object = object> = DataTableBaseProps<
  Row,
  Filters
> &
  DataTableArrangeProps &
  DataTablePagesProps &
  DataTableSelectProps<Filters>;

/** What the parts of a data table read of the props of either kind. */
type TableInput<Row, Filters extends object> = DataTableSharedProps<
  Row,
  Filters
> & { readonly words: DataTableSharedWords };

export type {
  DataTableArrangeProps,
  DataTableBaseProps,
  DataTableColumn,
  DataTableCursors,
  DataTablePagesProps,
  DataTableProps,
  DataTableSelectProps,
  DataTableSharedProps,
  TableInput,
};
