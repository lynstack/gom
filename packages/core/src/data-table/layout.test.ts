import type { DataTableLayout, PinRoom, PlacedColumn } from "./layout.ts";
import {
  ROOMY,
  pinRoomIn,
  pinsOf,
  placeColumns,
  widthWithin,
  withPin,
} from "./layout.ts";
import { describe, expect, it } from "vitest";

const COLUMNS = [
  { id: "who", narrow: "title", width: 200 },
  { id: "code" },
  { id: "city", width: 120 },
  { id: "amount", width: 140 },
] as const;

/** The shown columns in words, from the start: `who@start*` is pinned there and the last that stays, `code` scrolls. */
function shown(layout: DataTableLayout, room: PinRoom = ROOMY): string {
  return placeColumns(COLUMNS, layout, {
    beside: { end: 56, start: 48 },
    room,
  })
    .map((placed: PlacedColumn) => {
      const pin = placed.offset === undefined ? "" : `@${placed.side ?? ""}`;
      return `${COLUMNS[placed.index]?.id ?? ""}${pin}${placed.edge ? "*" : ""}`;
    })
    .join(" ");
}

describe(placeColumns, () => {
  it("pins the title alone when neither the user nor a column pins one", () => {
    expect(shown({})).toBe("who@start* code city amount");
  });

  it("puts the pinned columns at their sides, in the order of the layout", () => {
    expect(shown({ pinned: { end: ["code"], start: ["city", "who"] } })).toBe(
      "city@start who@start* amount code@end*",
    );
  });

  it("leaves hidden columns out, pinned ones too", () => {
    expect(
      shown({
        hidden: ["who", "code"],
        pinned: { end: [], start: ["who", "city"] },
      }),
    ).toBe("city@start* amount");
  });

  it("lets go of the innermost pins past the room there is, in their places", () => {
    const pinned = { end: ["amount"], start: ["who", "code", "city"] };

    expect(shown({ pinned }, { end: 0, start: 2 })).toBe(
      "who@start code@start* city amount",
    );
  });

  it("holds each pin past the widths of those outside it, and what stands beside the columns", () => {
    const placed = placeColumns(
      COLUMNS,
      { pinned: { end: ["city", "amount"], start: ["who", "code"] } },
      { beside: { end: 56, start: 48 }, room: ROOMY },
    );

    expect(placed.map((column: PlacedColumn) => column.offset)).toStrictEqual([
      "calc(48px)",
      "calc(48px + var(--column-0))",
      "calc(56px + var(--column-3))",
      "calc(56px)",
    ]);
  });
});

describe(pinsOf, () => {
  it("takes the pins that the columns say, until the user pins others", () => {
    const columns = [
      { id: "a", narrow: "title" },
      { id: "b", pin: "end" },
    ] as const;

    expect(pinsOf(columns, {})).toStrictEqual({ end: ["b"], start: [] });
    expect(
      pinsOf(columns, { pinned: { end: [], start: ["a"] } }),
    ).toStrictEqual({ end: [], start: ["a"] });
  });
});

describe(withPin, () => {
  it("pins a column innermost at its side, once, and takes the pin off", () => {
    const start = withPin(COLUMNS, {}, { id: "city", side: "start" });
    const end = withPin(COLUMNS, start, { id: "city", side: "end" });
    const more = withPin(COLUMNS, end, { id: "code", side: "end" });

    expect(start.pinned).toStrictEqual({ end: [], start: ["who", "city"] });
    expect(more.pinned).toStrictEqual({
      end: ["code", "city"],
      start: ["who"],
    });
    expect(
      withPin(COLUMNS, more, { id: "city", side: undefined }).pinned,
    ).toStrictEqual({ end: ["code"], start: ["who"] });
  });
});

describe(pinRoomIn, () => {
  const pinned = { end: ["amount"], start: ["who", "code"] };
  // Beside the pins: 240 px to scroll, 48 and 56 px for the checkbox and the actions.
  const beside = 240 + 48 + 56;

  it.each([
    [beside + 200 + 150 + 140, { end: 1, start: 2 }],
    [beside + 200 + 150 + 139, { end: 0, start: 2 }],
    [beside + 200 + 149, { end: 1, start: 1 }],
    [100, { end: 0, start: 1 }],
  ])("keeps in a table of %i px %j", (width: number, room: PinRoom) => {
    expect(pinRoomIn(width, COLUMNS, { pinned })).toStrictEqual(room);
  });

  it("counts the widths that the user chose", () => {
    expect(
      pinRoomIn(beside + 490, COLUMNS, { pinned, widths: { code: 400 } }),
    ).toStrictEqual({ end: 1, start: 1 });
  });
});

describe(widthWithin, () => {
  it.each([
    [79.6, 80],
    [12, 80],
    [150.4, 150],
    [801, 800],
  ])("takes %d px as %i px", (width, within) => {
    expect(widthWithin(width)).toBe(within);
  });
});
