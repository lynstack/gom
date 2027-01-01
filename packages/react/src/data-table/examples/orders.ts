import type {
  DataTableColumn,
  DataTableQuery,
} from "@lynstack/gom-react/data-table";

/** An order of a pottery shop. */
interface Order {
  readonly customer: string;
  readonly date: string;
  readonly id: string;
  readonly item: string;
  readonly status: string;
  readonly total: number;
}

const CUSTOMERS = ["Mai Trần", "Jonas Weber", "Ana Costa", "Hải Nguyễn"];
const ITEMS = ["Teapot", "Rice bowl", "Lotus plate"];
const STATUSES = ["Paid", "Shipped", "Waiting", "Paid", "Refunded"];

/** How many orders the shop has. */
const COUNT = 58;
/** The number of the newest order. */
const NEWEST = 1058;
const DAY_MS = 86_400_000;
/** How many letters of a time its day takes. */
const DAY = "2026-12-28".length;
const LAST_DAY = Date.parse("2026-12-28");
/** What makes the totals differ, in dollars. */
const PRICES = { least: 18, most: 240, step: 37 } as const;

/** The orders of the shop, the newest first. */
const ORDERS: readonly Order[] = Array.from(
  { length: COUNT },
  (_none: unknown, at: number) => ({
    customer: CUSTOMERS[at % CUSTOMERS.length] ?? "",
    date: new Date(LAST_DAY - at * DAY_MS).toISOString().slice(0, DAY),
    id: `${NEWEST - at}`,
    item: ITEMS[at % ITEMS.length] ?? "",
    status: STATUSES[at % STATUSES.length] ?? "",
    total: PRICES.least + ((at * PRICES.step) % PRICES.most),
  }),
);

/** The columns. They are outside the component, so that they are the same array on every render. */
const COLUMNS: readonly DataTableColumn<Order>[] = [
  {
    header: "Customer",
    id: "customer",
    narrow: "title",
    searchable: true,
    sort: { ascending: "A to Z", descending: "Z to A" },
    value: (order) => order.customer,
    width: 130,
  },
  {
    header: "Item",
    id: "item",
    narrow: "meta",
    searchable: true,
    value: (order) => order.item,
    width: 108,
  },
  {
    filter: (order, status: string) => order.status === status,
    header: "Status",
    id: "status",
    value: (order) => order.status,
    width: 90,
  },
  {
    header: "Date",
    id: "date",
    sort: {
      ascending: "Oldest first",
      descending: "Newest first",
      first: "descending",
    },
    value: (order) => order.date,
    width: 112,
  },
  {
    cell: (order) => `$${order.total}`,
    header: "Total",
    id: "total",
    narrow: "aside",
    numeric: true,
    sort: {
      ascending: "Lowest first",
      descending: "Highest first",
      first: "descending",
    },
    value: (order) => order.total,
    width: 80,
  },
];

/** What a table asks for when it opens. */
const FIRST: DataTableQuery = {
  filters: {},
  page: 1,
  pageSize: 5,
  search: "",
  sort: { column: "date", direction: "descending" },
};

export { COLUMNS, FIRST, ORDERS };
export type { Order };
