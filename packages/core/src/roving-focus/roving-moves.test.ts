import { describe, expect, it } from "vitest";

import { movedTo, nearestTo } from "./roving-moves.ts";

// What a row does with these in a page is tested in one, with the
// toolbar that keeps it (`packages/react/src/toolbar/toolbar.test.tsx`).

describe(movedTo, () => {
  it.each([
    ["ArrowRight", 0, 1],
    ["ArrowRight", 3, 4],
    ["ArrowLeft", 3, 2],
    ["ArrowLeft", 1, 0],
  ])(
    "%s from the tool at %i of five moves to the one at %i",
    (key: string, at: number, to: number) => {
      expect(movedTo(key, { at, count: 5, rtl: false })).toBe(to);
    },
  );

  it("goes around the ends of the row", () => {
    expect(movedTo("ArrowRight", { at: 4, count: 5, rtl: false })).toBe(0);
    expect(movedTo("ArrowLeft", { at: 0, count: 5, rtl: false })).toBe(4);
  });

  it("moves by the way the text runs: from right to left, the left arrow is the one to the next", () => {
    expect(movedTo("ArrowLeft", { at: 1, count: 5, rtl: true })).toBe(2);
    expect(movedTo("ArrowRight", { at: 1, count: 5, rtl: true })).toBe(0);
    expect(movedTo("ArrowLeft", { at: 4, count: 5, rtl: true })).toBe(0);
  });

  it("moves to the first by Home and to the last by End, whatever the way of the text", () => {
    expect(movedTo("Home", { at: 3, count: 5, rtl: false })).toBe(0);
    expect(movedTo("End", { at: 1, count: 5, rtl: false })).toBe(4);
    expect(movedTo("Home", { at: 3, count: 5, rtl: true })).toBe(0);
    expect(movedTo("End", { at: 1, count: 5, rtl: true })).toBe(4);
  });

  it("stays on the one tool of a row of one", () => {
    expect(movedTo("ArrowRight", { at: 0, count: 1, rtl: false })).toBe(0);
    expect(movedTo("ArrowLeft", { at: 0, count: 1, rtl: false })).toBe(0);
  });

  it.each(["ArrowDown", "ArrowUp", "Tab", "Enter", " ", "a", "constructor"])(
    "moves nothing for %j",
    (key: string) => {
      expect(movedTo(key, { at: 1, count: 5, rtl: false })).toBeUndefined();
    },
  );

  it.each([-1, 5, 6])(
    "moves nothing from a place that is not in the row: %i of five",
    (at: number) => {
      expect(
        movedTo("ArrowRight", { at, count: 5, rtl: false }),
      ).toBeUndefined();
      expect(movedTo("Home", { at, count: 5, rtl: false })).toBeUndefined();
    },
  );

  it("moves nothing in a row with no tool", () => {
    expect(movedTo("End", { at: 0, count: 0, rtl: false })).toBeUndefined();
  });
});

describe(nearestTo, () => {
  it("is the first after it that can take the focus", () => {
    expect(nearestTo(1, [true, false, false, true, true])).toBe(3);
  });

  it("is the last before it when none after it can", () => {
    expect(nearestTo(2, [true, true, false, false])).toBe(1);
    expect(nearestTo(3, [true, false, false, false])).toBe(0);
  });

  it("is never the tool itself, though it can take the focus", () => {
    expect(nearestTo(1, [true, true, false])).toBe(0);
    expect(nearestTo(0, [true, false, true])).toBe(2);
  });

  it("is nothing when no other can", () => {
    expect(nearestTo(0, [false, false])).toBeUndefined();
    expect(nearestTo(0, [true])).toBeUndefined();
    expect(nearestTo(0, [])).toBeUndefined();
  });

  it("is the first that can, from a tool that has left the row", () => {
    expect(nearestTo(-1, [false, true, true])).toBe(1);
  });
});
