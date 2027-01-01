import { Badge } from "@lynstack/gom-react/badge";
import type { DataTableColumn } from "@lynstack/gom-react/data-table";

/** An order of a shop. */
interface Order {
  readonly amount: number;
  readonly city: string;
  readonly date: string;
  readonly id: string;
  readonly item: string;
  readonly status: keyof typeof STATUSES;
  readonly who: string;
}

/** What the user can filter the orders by. */
interface OrderFilters {
  readonly status?: readonly string[] | undefined;
}

/** How each state of an order reads, and looks. */
const STATUSES = {
  back: { label: "Hoàn tiền", variant: "destructive" },
  paid: { label: "Đã trả", variant: "success" },
  sent: { label: "Đang giao", variant: "neutral" },
  wait: { label: "Chờ trả", variant: "warning" },
} as const;

const FAMILIES = ["Nguyễn", "Trần", "Lê", "Phạm", "Đặng", "Vũ", "Huỳnh"];
const NAMES = ["Thị Ánh Tuyết", "Minh", "Hoàng Yến", "Đức Thuận", "Bảo Ngọc"];
const CITIES = ["Hà Nội", "Đà Nẵng", "Huế", "Cần Thơ", "Buôn Ma Thuột"];
const ITEMS = ["Ấm men ngọc", "Bát sứ", "Lọ hoa", "Đĩa men lam"];
const STATES = ["paid", "wait", "sent", "paid", "back", "paid"] as const;

/** How many orders the shop has. */
const COUNT = 124;
/** The number of the first order. */
const FIRST = 2401;
/** Steps with no common factor with the lists, so that no two rows near each other read alike. */
const STEPS = { amount: 37_000, days: 53, most: 23 } as const;
const DAY_MS = 86_400_000;
const LAST_DAY = Date.parse("2026-12-28");

/** The one of `list` at `at`, which starts again at its end. */
function oneOf<One>(list: readonly One[], at: number): One | undefined {
  return list[at % list.length];
}

/** The order at `at`, the same each time. */
function orderAt(at: number): Order {
  const day = new Date(LAST_DAY - ((at * STEPS.days) % COUNT) * DAY_MS);
  return {
    amount: STEPS.amount * (((at * STEPS.days) % STEPS.most) + 1),
    city: oneOf(CITIES, at) ?? "",
    date: day.toISOString().slice(0, "2026-12-28".length),
    id: `DH-${FIRST + at}`,
    item: oneOf(ITEMS, at) ?? "",
    status: oneOf(STATES, at) ?? "paid",
    who: `${oneOf(FAMILIES, at) ?? ""} ${oneOf(NAMES, at) ?? ""}`,
  };
}

/** The orders of the shop. */
const ORDERS: readonly Order[] = Array.from(
  { length: COUNT },
  (_none: unknown, at: number) => orderAt(at),
);

const MONEY = new Intl.NumberFormat("vi", {
  currency: "VND",
  style: "currency",
});

const DATE = new Intl.DateTimeFormat("vi", {
  day: "2-digit",
  month: "2-digit",
  timeZone: "UTC",
  year: "numeric",
});

/** What an order cost and when it was made, each of which sorts the orders from the most. */
const MEASURED: readonly DataTableColumn<Order>[] = [
  {
    cell: (order: Order) => DATE.format(new Date(order.date)),
    header: "Ngày đặt",
    id: "date",
    sort: {
      ascending: "Cũ nhất trước",
      descending: "Mới nhất trước",
      first: "descending",
    },
    value: (order: Order) => order.date,
    width: 120,
  },
  {
    cell: (order: Order) => MONEY.format(order.amount),
    header: "Số tiền",
    id: "amount",
    narrow: "aside",
    numeric: true,
    sort: {
      ascending: "Thấp nhất trước",
      descending: "Cao nhất trước",
      first: "descending",
    },
    value: (order: Order) => order.amount,
    width: 130,
  },
];

/** The columns of the table of orders. */
const COLUMNS: readonly DataTableColumn<Order>[] = [
  {
    header: "Khách",
    id: "who",
    narrow: "title",
    searchable: true,
    sort: { ascending: "A đến Y", descending: "Y đến A" },
    value: (order: Order) => order.who,
    width: 190,
  },
  {
    header: "Mã đơn",
    id: "id",
    narrow: "meta",
    searchable: true,
    value: (order: Order) => order.id,
    width: 100,
  },
  {
    cell: (order: Order) => (
      <Badge variant={STATUSES[order.status].variant}>
        {STATUSES[order.status].label}
      </Badge>
    ),
    filter: (order: Order, only: readonly string[]) =>
      only.includes(order.status),
    header: "Trạng thái",
    id: "status",
    narrow: "meta",
    value: (order: Order) => STATUSES[order.status].label,
    width: 120,
  },
  {
    header: "Món",
    id: "item",
    searchable: true,
    value: (order: Order) => order.item,
    width: 140,
  },
  {
    header: "Nơi giao",
    id: "city",
    sort: { ascending: "A đến Y", descending: "Y đến A" },
    value: (order: Order) => order.city,
    width: 145,
  },
  ...MEASURED,
];

export { COLUMNS, ORDERS, STATUSES, orderAt };
export type { Order, OrderFilters };
