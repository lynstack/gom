import type {
  DataTableArrangeProps,
  DataTableSelectProps,
  DataTableSharedProps,
  DataTableSharedWords,
} from "#src/data-table/data-table.entry.ts";

/** Every word that a virtual data table says. */
interface VirtualDataTableWords extends DataTableSharedWords {
  /** How many rows match: "1,204 orders". The count is `undefined` where the server does not say it. */
  readonly total: (rowCount: number | undefined) => string;
  /** Stands in the last row while more rows are on their way: "Loading more…". */
  readonly loadingMore: string;
  /** Stands in the last row when they failed to load, beside the button that asks again. */
  readonly moreFailed: string;
}

/** The props that tell a virtual data table from a DataTable. */
interface VirtualDataTableBaseProps<
  Row,
  Filters extends object,
> extends DataTableSharedProps<Row, Filters> {
  /**
   * Whether there are more rows than `rows` holds: `ready` when your app
   * can ask for them, `loading` while it does, `failed` when it could not,
   * and `end` after the last one.
   */
  readonly more: "end" | "failed" | "loading" | "ready";
  /**
   * Called to ask for the rows after the last one: before the user
   * reaches it, while `more` is `ready`, and when the user presses "Try
   * again" in the last row. Add them to `rows`.
   */
  readonly onMore: () => void;
  /** Every word that the table says. */
  readonly words: VirtualDataTableWords;
}

/** The props of a VirtualDataTable. Its query always asks from page 1: `onMore` asks for the rest. */
type VirtualDataTableProps<
  Row,
  Filters extends object = object,
> = VirtualDataTableBaseProps<Row, Filters> &
  DataTableArrangeProps &
  DataTableSelectProps<Filters>;

export type {
  VirtualDataTableBaseProps,
  VirtualDataTableProps,
  VirtualDataTableWords,
};
