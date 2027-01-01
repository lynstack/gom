import { DataTable, NOTHING_SELECTED } from "./data-table.entry.ts";
import type {
  DataTableBaseProps,
  DataTableColumn,
  DataTableQuery,
} from "./data-table.entry.ts";
import type { ReactNode } from "react";
import { WORDS } from "./data-table-words.cases.tsx";

/** A bill of these tests. */
interface Bill {
  readonly id: string;
  readonly total: number;
  readonly who: string;
}

type BillProps = DataTableBaseProps<Bill, object>;

/** Five bills, by the order they came in. */
const BILLS: readonly Bill[] = [
  { id: "a", total: 30, who: "Đỗ Ánh" },
  { id: "b", total: 10, who: "An Bình" },
  { id: "c", total: 50, who: "Cao Minh" },
  { id: "d", total: 20, who: "Dương Huệ" },
  { id: "e", total: 40, who: "Ân Phúc" },
];

const COLUMNS: readonly DataTableColumn<Bill>[] = [
  {
    cell: (bill: Bill) => bill.who,
    header: "Khách",
    id: "who",
    narrow: "title",
    searchable: true,
    sort: { ascending: "A đến Z", descending: "Z đến A" },
    value: (bill: Bill) => bill.who,
  },
  {
    cell: (bill: Bill) => bill.total,
    header: "Tổng",
    id: "total",
    numeric: true,
    sort: {
      ascending: "Thấp nhất trước",
      descending: "Cao nhất trước",
      first: "descending",
    },
    value: (bill: Bill) => bill.total,
  },
];

const FIRST: DataTableQuery = {
  filters: {},
  page: 1,
  pageSize: 2,
  search: "",
};

function ignore(): void {
  // The test reads what is drawn, or gives a spy of its own.
}

/** What a test says of a table that stands still. */
type Said = Partial<BillProps>;

/** A table that stands still, but for what `props` say. */
function Still(props: Said): ReactNode {
  return (
    <DataTable
      bulkActions={props.bulkActions}
      busy={props.busy}
      columns={props.columns ?? COLUMNS}
      data-part={props["data-part"]}
      data-testid={props["data-testid"]}
      empty="Chưa có hóa đơn nào."
      error={props.error}
      id={props.id}
      label="Hóa đơn"
      layout={props.layout ?? {}}
      onLayoutChange={props.onLayoutChange ?? ignore}
      onQueryChange={props.onQueryChange ?? ignore}
      onRetry={props.onRetry}
      onSelectedChange={props.onSelectedChange ?? ignore}
      pageSizes={props.pageSizes}
      pages={props.pages}
      query={props.query ?? FIRST}
      ref={props.ref}
      rowActions={props.rowActions}
      rowCount={props.rowCount}
      rowId={(bill: Bill) => bill.id}
      rowName={(bill: Bill) => bill.who}
      rows={props.rows}
      selectAll={props.selectAll}
      selected={props.selected ?? NOTHING_SELECTED}
      words={WORDS}
    />
  );
}

export { BILLS, COLUMNS, FIRST, Still, ignore };
export type { Bill, BillProps };
