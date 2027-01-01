import type { DataTableQuery, DataTableQueryChange } from "./query.ts";
import { changeQuery, sameMatch, withPageSize } from "./query.ts";
import { describe, expect, it } from "vitest";

interface Filters {
  readonly status?: readonly string[] | undefined;
}

/** The part of a query that says which page. */
type Paged = Pick<DataTableQuery, "page" | "pageSize">;

const QUERY: DataTableQuery<Filters> = {
  cursor: "c3",
  filters: { status: ["paid"] },
  page: 3,
  pageSize: 10,
  search: "minh",
  sort: { column: "date", direction: "descending" },
};

describe(changeQuery, () => {
  it.each([
    [{ search: "an" }],
    [{ filters: {} }],
    [{ sort: { column: "name", direction: "ascending" } as const }],
  ])(
    "changes %j, and starts again from the first page",
    (change: DataTableQueryChange<Filters>) => {
      expect(changeQuery(QUERY, change)).toStrictEqual({
        ...QUERY,
        ...change,
        cursor: undefined,
        page: 1,
      });
    },
  );
});

describe(withPageSize, () => {
  it.each([
    [
      { page: 1, pageSize: 10 },
      { page: 1, pageSize: 25 },
    ],
    [
      { page: 3, pageSize: 10 },
      { page: 1, pageSize: 25 },
    ],
    [
      { page: 4, pageSize: 10 },
      { page: 2, pageSize: 25 },
    ],
    [
      { page: 2, pageSize: 50 },
      { page: 6, pageSize: 10 },
    ],
    [
      { page: 6, pageSize: 10 },
      { page: 2, pageSize: 50 },
    ],
  ])("keeps the first row of %j in sight, on %j", (from: Paged, to: Paged) => {
    expect(
      withPageSize({ ...QUERY, ...from }, to.pageSize, false),
    ).toMatchObject({ ...to, cursor: undefined });
  });

  it("starts again where the pages have cursors, since none leads to the page", () => {
    expect(withPageSize(QUERY, 5, true)).toMatchObject({
      cursor: undefined,
      page: 1,
      pageSize: 5,
    });
  });
});

describe(sameMatch, () => {
  it.each([
    [{}, {}, true],
    [{ status: ["a", "b"] }, { status: ["a", "b"] }, true],
    [{ status: undefined }, {}, true],
    [{ status: ["a", "b"] }, { status: ["b", "a"] }, false],
    [{ status: ["a"] }, { status: ["a", "b"] }, false],
    [{ status: ["a"] }, {}, false],
    [{ from: 1 }, { to: 1 }, false],
    [{ from: Number.NaN }, { from: Number.NaN }, true],
  ])("says of %j and %j: %j", (one: object, other: object, same: boolean) => {
    expect(
      sameMatch({ filters: one, search: "" }, { filters: other, search: "" }),
    ).toBe(same);
  });

  it("tells two searches apart under the same filters", () => {
    expect(
      sameMatch({ filters: {}, search: "a" }, { filters: {}, search: "b" }),
    ).toBe(false);
  });
});
