import { describe, expect, it, vi } from "vitest";
import { queryRows, selectedRows } from "./query-rows.ts";
import type { DataTableColumn } from "./column.ts";
import type { DataTableQuery } from "./query.ts";
import { selectMatching } from "./selection.ts";

interface Order {
  readonly id: string;
  readonly who: string;
  readonly city?: string | undefined;
  readonly amount?: number | undefined;
  readonly status: string;
}

interface Filters {
  readonly status?: readonly string[] | undefined;
}

const ORDERS: readonly Order[] = [
  { id: "1", who: "Đặng Minh", city: "Hà Nội", amount: 200, status: "paid" },
  { id: "2", who: "An Bình", city: "Đà Nẵng", amount: 50, status: "sent" },
  { id: "3", who: "Dương Ánh", amount: 200, status: "paid" },
  { id: "4", who: "Ân Huệ", city: "Huế", status: "back" },
  { id: "5", who: "Tầng 10", city: "", amount: 0, status: "paid" },
  { id: "6", who: "Tầng 9", city: "Hà Nội", amount: 120, status: "sent" },
];

const COLUMNS: readonly DataTableColumn<Order>[] = [
  { id: "who", header: "Khách", value: (order) => order.who, searchable: true },
  {
    id: "city",
    header: "Nơi giao",
    value: (order) => order.city,
    searchable: true,
  },
  { id: "amount", header: "Số tiền", value: (order) => order.amount },
  {
    id: "status",
    header: "Trạng thái",
    value: (order) => order.status,
    filter: (order, only: readonly string[]) => only.includes(order.status),
  },
];

const QUERY: DataTableQuery<Filters> = {
  filters: {},
  page: 1,
  pageSize: 10,
  search: "",
};

/** The ids of the rows that `query` finds on its page, in their order. */
function found(query: Partial<DataTableQuery<Filters>>): string {
  return queryRows(ORDERS, COLUMNS, { ...QUERY, ...query })
    .rows.map((order: Order) => order.id)
    .join(" ");
}

describe(queryRows, () => {
  it("gives the rows as they are to a query that asks for nothing", () => {
    expect(found({})).toBe("1 2 3 4 5 6");
  });

  it.each([
    ["who", "ascending", "2 4 3 1 6 5"],
    ["who", "descending", "5 6 1 3 4 2"],
    // Two equal amounts keep their order, both ways, and none comes last.
    ["amount", "ascending", "5 2 6 1 3 4"],
    ["amount", "descending", "1 3 6 2 5 4"],
    ["city", "ascending", "2 1 6 4 3 5"],
    ["city", "descending", "4 1 6 2 3 5"],
  ] as const)("sorts by %s, %s", (column, direction, ids) => {
    expect(found({ sort: { column, direction } })).toBe(ids);
  });

  it("keeps the order of the app for a column that it does not know", () => {
    expect(found({ sort: { column: "no", direction: "ascending" } })).toBe(
      "1 2 3 4 5 6",
    );
  });

  it.each([
    ["minh", "1"],
    ["dang", "1"],
    ["ĐẶNG", "1"],
    ["noi", "1 6"],
    ["noi dang", "1"],
    ["an", "1 2 3 4 5 6"],
    ["paid", ""],
  ])("finds the rows that hold %j in what is searched", (search, ids) => {
    expect(found({ search })).toBe(ids);
  });

  it("asks a filter of the column of its name, with its value", () => {
    expect(found({ filters: { status: ["paid", "back"] } })).toBe("1 3 4 5");
    expect(found({ filters: { status: undefined } })).toBe("1 2 3 4 5 6");
  });

  it("says which column a filter of the app has no answer for", () => {
    expect(() =>
      queryRows(ORDERS, COLUMNS, { ...QUERY, filters: { who: "An" } }),
    ).toThrow('queryRows found no column "who" with a filter');
  });

  it("gives one page, with the count of all that match", () => {
    const answer = queryRows(ORDERS, COLUMNS, {
      ...QUERY,
      filters: { status: ["paid", "sent"] },
      page: 2,
      pageSize: 2,
      sort: { column: "amount", direction: "ascending" },
    });

    expect(answer.rowCount).toBe(5);
    expect(answer.rows.map((order: Order) => order.id)).toStrictEqual([
      "6",
      "1",
    ]);
  });

  it("gives no row on a page past the last", () => {
    expect(found({ page: 3 })).toBe("");
  });

  it("answers each query anew, in any order they come", () => {
    const sort = { column: "amount", direction: "ascending" } as const;

    expect(found({ sort })).toBe("5 2 6 1 3 4");
    expect(found({ search: "noi", sort })).toBe("6 1");
    expect(found({ search: "noi" })).toBe("1 6");
    expect(found({ filters: { status: ["sent"] }, search: "noi" })).toBe("6");
    expect(found({ sort })).toBe("5 2 6 1 3 4");
  });

  it("reads no value again for another page, nor for another letter", () => {
    const value = vi.fn<(order: Order) => string>((order: Order) => order.who);
    const columns = [{ header: "Khách", id: "who", searchable: true, value }];
    const query = {
      ...QUERY,
      search: "a",
      sort: { column: "who", direction: "ascending" },
    } as const;
    queryRows(ORDERS, columns, query);
    const read = value.mock.calls.length;
    queryRows(ORDERS, columns, { ...query, page: 2 });
    queryRows(ORDERS, columns, { ...query, search: "an" });

    // Once to sort, and once to search.
    expect(read).toBe(2 * ORDERS.length);
    expect(value).toHaveBeenCalledTimes(read);
  });
});

/** The id of a row. */
function rowId(order: Order): string {
  return order.id;
}

/** The ids of the rows that `selection` stands for. */
function idsOf(
  selection: Parameters<typeof selectedRows<Order, Filters>>[1]["selection"],
): readonly string[] {
  return selectedRows(ORDERS, { columns: COLUMNS, rowId, selection }).map(
    (order: Order) => rowId(order),
  );
}

describe(selectedRows, () => {
  it("gives the rows of some ids, in the order of the app", () => {
    expect(idsOf({ ids: ["6", "2", "gone"], kind: "rows" })).toStrictEqual([
      "2",
      "6",
    ]);
  });

  it("gives every row that matches but those left out", () => {
    const selection = selectMatching<Filters>({
      filters: { status: ["paid"] },
      search: "",
    });

    expect(idsOf(selection)).toStrictEqual(["1", "3", "5"]);
    expect(
      idsOf({ ...selection, except: ["3"], kind: "matching" }),
    ).toStrictEqual(["1", "5"]);
  });
});
