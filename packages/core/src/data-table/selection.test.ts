import {
  NOTHING_SELECTED,
  countSelected,
  idsBetween,
  selectMatching,
  selectRows,
  selectedIn,
  selectionUnder,
} from "./selection.ts";
import { describe, expect, it } from "vitest";
import type { DataTableMatch } from "./query.ts";
import type { DataTableSelection } from "./selection.ts";

const MATCH: DataTableMatch<{ readonly status: readonly string[] }> = {
  filters: { status: ["paid"] },
  search: "minh",
};
const ALL = selectMatching(MATCH);

describe(selectRows, () => {
  it("selects rows by their ids, each once, and clears them", () => {
    const two = selectRows(NOTHING_SELECTED, ["a", "b"], true);
    const three = selectRows(two, ["b", "c"], true);

    expect(three).toStrictEqual({ ids: ["a", "b", "c"], kind: "rows" });
    expect(selectRows(three, ["a", "c"], false)).toStrictEqual({
      ids: ["b"],
      kind: "rows",
    });
  });

  it("leaves a row out of all that match, and takes it back", () => {
    const but = selectRows(ALL, ["a", "b"], false);

    expect(but).toStrictEqual({ ...ALL, except: ["a", "b"] });
    expect(selectRows(but, ["a"], true)).toStrictEqual({
      ...ALL,
      except: ["b"],
    });
  });
});

describe(selectionUnder, () => {
  it("keeps all that match under the same search and filters, in any order of the rows", () => {
    expect(
      selectionUnder(ALL, { filters: { status: ["paid"] }, search: "minh" }),
    ).toBe(ALL);
  });

  it.each([
    [{ filters: { status: ["paid"] }, search: "an" }],
    [{ filters: { status: ["sent"] }, search: "minh" }],
  ])("selects nothing of all that match under %j", (match: typeof MATCH) => {
    expect(selectionUnder(ALL, match)).toBe(NOTHING_SELECTED);
  });

  it("keeps rows that were selected one by one under any search", () => {
    const rows = selectRows(NOTHING_SELECTED, ["a"], true);

    expect(selectionUnder(rows, MATCH)).toBe(rows);
  });
});

describe(countSelected, () => {
  it.each([
    [selectRows(NOTHING_SELECTED, ["a", "b"], true), 40, 2],
    [selectRows(NOTHING_SELECTED, ["a", "b"], true), undefined, 2],
    [ALL, 40, 40],
    [selectRows(ALL, ["a", "b"], false), 40, 38],
    [selectRows(ALL, ["a", "b"], false), 1, 0],
    [ALL, undefined, undefined],
  ])(
    "counts %j of %j rows as %j",
    (
      selection: DataTableSelection,
      rowCount: number | undefined,
      count: number | undefined,
    ) => {
      expect(countSelected(selection, rowCount)).toBe(count);
    },
  );
});

describe(selectedIn, () => {
  it("knows a row by its id, and by not being left out", () => {
    const byId = selectedIn(selectRows(NOTHING_SELECTED, ["a"], true));
    const byMatch = selectedIn(selectRows(ALL, ["a"], false));

    expect([byId("a"), byId("b")]).toStrictEqual([true, false]);
    expect([byMatch("a"), byMatch("b")]).toStrictEqual([false, true]);
  });
});

describe(idsBetween, () => {
  const ids = ["a", "b", "c", "d"];

  it.each([
    ["b", "d", ["b", "c", "d"]],
    ["d", "b", ["b", "c", "d"]],
    ["b", "b", ["b"]],
    ["gone", "c", ["c"]],
    [undefined, "c", ["c"]],
  ])(
    "from %j to %j are %j",
    (from: string | undefined, to: string, between: readonly string[]) => {
      expect(idsBetween(ids, from, to)).toStrictEqual(between);
    },
  );
});
