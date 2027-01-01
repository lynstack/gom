import type { LabelPart, Place } from "./text-match.ts";
import { describe, expect, it } from "vitest";
import { partsOf, placeOf } from "./text-match.ts";

/** `label` with what `query` matches between brackets. */
function marked(label: string, query: string): string {
  return partsOf(label, query)
    .map((part: LabelPart) => (part.matched ? `[${part.text}]` : part.text))
    .join("");
}

describe(partsOf, () => {
  it.each([
    ["Đà Nẵng", "", "Đà Nẵng"],
    ["Đà Nẵng", "da", "[Đà] Nẵng"],
    ["Đà Nẵng", "nang", "Đà [Nẵng]"],
    ["Đà Nẵng", "da na", "[Đà] [Nẵ]ng"],
    ["Đà Nẵng", "zz", "Đà Nẵng"],
    ["Hà Nội", "o", "Hà N[ộ]i"],
    // The same label with its marks as letters of their own.
    ["Đà Nẵng".normalize("NFD"), "nang", "Đà [Nẵng]"],
    ["", "a", ""],
  ])("marks in %j what %j matches", (label, query, shown) => {
    expect(marked(label, query)).toBe(shown);
  });

  it("gives each part a place of its own", () => {
    const places = partsOf("Đà Nẵng", "da nang").map(
      (part: LabelPart) => part.at,
    );

    expect(new Set(places).size).toBe(places.length);
  });
});

describe(placeOf, () => {
  it.each([
    ["n", { at: 5, starts: true }],
    ["ha", { at: 1, starts: false }],
    ["-", { at: 8, starts: false }],
    ["z", { at: -1, starts: false }],
  ])(
    "finds %j in the words, at the start of one where it can",
    (word: string, place: Place) => {
      expect(placeOf(word, "phan nha-xe")).toStrictEqual(place);
    },
  );
});
