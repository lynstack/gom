import type { ComboboxEntry, ComboboxOption } from "./combobox-option.ts";
import { describe, expect, it } from "vitest";
import { entriesFound, isNamed, partsOf } from "./combobox-match.ts";
import type { LabelPart } from "./combobox-match.ts";

/** Options of these labels, each its own value. */
function optionsOf(...labels: readonly string[]): readonly ComboboxOption[] {
  return labels.map((label: string) => ({ label, value: label }));
}

/** The labels found among `labels` for `query`, in their order. */
function found(labels: readonly string[], query: string): readonly unknown[] {
  return entriesFound(optionsOf(...labels), query).map(
    (entry: ComboboxEntry): unknown => entry.label,
  );
}

/** `label` with what `query` matches between brackets. */
function marked(label: string, query: string): string {
  return partsOf(label, query)
    .map((part: LabelPart) => (part.matched ? `[${part.text}]` : part.text))
    .join("");
}

describe(entriesFound, () => {
  it("finds every option for no text, in their order", () => {
    expect(found(["Huế", "Đà Lạt"], "")).toStrictEqual(["Huế", "Đà Lạt"]);
  });

  it.each([
    ["da nang", ["Đà Nẵng"]],
    ["ĐÀ N", ["Đà Nẵng"]],
    ["nang da", ["Đà Nẵng"]],
    ["  hue ", ["Huế"]],
    ["hue nang", []],
    ["é", []],
  ])(
    "finds by %j, whatever the case, the marks and the order of its words",
    (query: string, labels: readonly string[]) => {
      expect(found(["Đà Nẵng", "Huế"], query)).toStrictEqual(labels);
    },
  );

  it("puts the options where the text starts a word before those where it is only inside one, each in their order", () => {
    expect(
      found(["Vinh", "Hà Nội", "Phan Thiết", "Nha Trang"], "n"),
    ).toStrictEqual(["Hà Nội", "Nha Trang", "Vinh", "Phan Thiết"]);
  });

  it("finds an option by its keywords, and not by its description", () => {
    const options: readonly ComboboxOption[] = [
      {
        description: "Miền Nam",
        keywords: ["Sài Gòn"],
        label: "TP. Hồ Chí Minh",
        value: "hcm",
      },
    ];

    expect(entriesFound(options, "sai gon")).toStrictEqual(options);
    expect(entriesFound(options, "mien nam")).toStrictEqual([]);
  });

  it("keeps a group while one of its options is found, with those alone", () => {
    const groups = [
      { label: "Tiếng Việt", options: optionsOf("Lan", "Minh") },
      { label: "English", options: optionsOf("Ava") },
    ];

    expect(entriesFound(groups, "minh")).toStrictEqual([
      { label: "Tiếng Việt", options: optionsOf("Minh") },
    ]);
  });
});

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

describe(isNamed, () => {
  it.each([
    ["Đà Nẵng", true],
    ["đà nẵng", true],
    ["Đà", false],
  ])("says of %j whether it is the name of Đà Nẵng", (text, said) => {
    expect(isNamed({ label: "Đà Nẵng", value: "da-nang" }, text)).toBe(said);
  });
});
