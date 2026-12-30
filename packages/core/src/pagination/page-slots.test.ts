import { describe, expect, it } from "vitest";
import { pageSlots, pageWithin } from "./page-slots.ts";
import type { PageSlot } from "./page-slots.ts";

/** The places of a row in words, a gap as three dots: `1 … 4 5 6 … 24`. */
function rowOf(page: number, pageCount: number): string {
  return pageSlots(page, pageCount)
    .map((slot: PageSlot) => (typeof slot === "number" ? `${slot}` : "…"))
    .join(" ");
}

describe(pageSlots, () => {
  it.each([
    [1, 1, "1"],
    [2, 4, "1 2 3 4"],
    [4, 7, "1 2 3 4 5 6 7"],
    [1, 8, "1 2 3 4 5 … 8"],
    [4, 8, "1 2 3 4 5 … 8"],
    [5, 8, "1 … 4 5 6 7 8"],
    [1, 24, "1 2 3 4 5 … 24"],
    [4, 24, "1 2 3 4 5 … 24"],
    [5, 24, "1 … 4 5 6 … 24"],
    [20, 24, "1 … 19 20 21 … 24"],
    [21, 24, "1 … 20 21 22 23 24"],
    [24, 24, "1 … 20 21 22 23 24"],
  ])("page %i of %i is the row %s", (page, pageCount, row) => {
    expect(rowOf(page, pageCount)).toBe(row);
  });

  it("has no place for a list with no page", () => {
    expect(pageSlots(1, 0)).toStrictEqual([]);
  });

  it("keeps seven places, the current page among them and none twice, on every page of 8 to 40", () => {
    const rows = Array.from({ length: 40 - 7 }, (_none: unknown, at: number) =>
      Array.from({ length: at + 8 }, (_page: unknown, before: number) => {
        const slots = pageSlots(before + 1, at + 8);
        return [slots.length, new Set(slots).size, slots.includes(before + 1)];
      }),
    ).flat();

    expect(rows).toHaveLength(792);
    expect(new Set(rows.map(String))).toStrictEqual(new Set(["7,7,true"]));
  });
});

describe(pageWithin, () => {
  it.each([
    [3, 3],
    [1, 1],
    [24, 24],
    [25, 24],
    [Infinity, 24],
    [0, 1],
    [-4, 1],
    [0.5, 1],
    [2.9, 2],
    [Number.NaN, 1],
  ])("takes %d of 24 pages as page %i", (page, within) => {
    expect(pageWithin(page, 24)).toBe(within);
  });
});
