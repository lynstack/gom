import type {
  CommandPaletteEntry,
  CommandPaletteItem,
} from "./command-palette-item.ts";
import { blocksFound, blocksOf } from "./command-match.ts";
import { describe, expect, it } from "vitest";
import type { Block } from "./command-match.ts";

/** An item of `label`, its own value, which `keywords` find too. */
function item(
  label: string,
  ...keywords: readonly string[]
): CommandPaletteItem {
  return { href: `#${label}`, keywords, label, value: label };
}

/** The labels of `blocks`: those of each in a list, after its heading. */
function shown(blocks: readonly Block[]): readonly unknown[] {
  return blocks.map((block: Block) => [
    block.heading,
    ...block.options.map((one: CommandPaletteItem) => one.label),
  ]);
}

/** The labels found among `items`, which stand in no group, for `query`. */
function found(
  items: readonly CommandPaletteEntry[],
  query: string,
): readonly string[] {
  return blocksFound(items, query).flatMap((block: Block) =>
    block.options.map((one: CommandPaletteItem) => one.label),
  );
}

describe(blocksFound, () => {
  it("shows every item in the order of the app while nothing is typed", () => {
    const entries = [
      item("Cài đặt"),
      { items: [item("Mời"), item("Tạo")], label: "Nhóm" },
    ];

    expect(blocksFound(entries, "")).toStrictEqual(blocksOf(entries));
    expect(shown(blocksOf(entries))).toStrictEqual([
      [undefined, "Cài đặt"],
      ["Nhóm", "Mời", "Tạo"],
    ]);
  });

  it("puts an item that its label answers before one that a keyword does, though the keyword starts a word", () => {
    expect(
      found([item("Đổi giao diện", "theme"), item("Xthemes")], "theme"),
    ).toStrictEqual(["Xthemes", "Đổi giao diện"]);
  });

  it("puts a label where the text starts a word before one where it is inside one", () => {
    expect(found([item("Xuất"), item("Tạo uất")], "uat")).toStrictEqual([
      "Tạo uất",
      "Xuất",
    ]);
  });

  it.each([
    ["mời", ["Mời người", "Dự án mới"]],
    ["mới", ["Dự án mới", "Mời người"]],
    ["moi", ["Dự án mới", "Mời người"]],
    ["MỜI", ["Mời người", "Dự án mới"]],
  ])(
    "of two that answer alike, puts the one with the very marks of %j first",
    (query: string, labels: readonly string[]) => {
      expect(
        found([item("Dự án mới"), item("Mời người")], query),
      ).toStrictEqual(labels);
    },
  );

  it("finds the words of a text in the label and the keywords together", () => {
    expect(found([item("Hoá đơn", "invoice")], "invoice hoa")).toStrictEqual([
      "Hoá đơn",
    ]);
    expect(found([item("Hoá đơn", "invoice")], "invoice card")).toStrictEqual(
      [],
    );
  });

  it("puts the group with the best answer first, in the order of the app among those as good, and drops one that has none", () => {
    const entries = [
      { items: [item("Trống")], label: "Không có" },
      { items: [item("Khác", "du an")], label: "Từ khoá" },
      { items: [item("Tạo dự án"), item("Dự án")], label: "Nhãn" },
      item("Dự án mẫu"),
    ];

    expect(shown(blocksFound(entries, "du an"))).toStrictEqual([
      ["Nhãn", "Tạo dự án", "Dự án"],
      [undefined, "Dự án mẫu"],
      ["Từ khoá", "Khác"],
    ]);
  });
});
