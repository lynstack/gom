import { collectionOf, typedAgainst } from "./select-collection.ts";
import { describe, expect, it } from "vitest";

describe(typedAgainst, () => {
  it.each([
    ["Đà Nẵng", "Da Nang"],
    ["đồng hồ", "dong ho"],
    ["Tiếng Việt", "Tieng Viet"],
    ["ẤỄỖỰ ấễỗự", "AEOU aeou"],
    ["Ưu tiên", "Uu tien"],
    ["English", "English"],
    ["Français", "Francais"],
    ["日本語", "日本語"],
    ["", ""],
  ])(
    "takes the marks off %j, and leaves its letters: %j",
    (label: string, typed: string) => {
      expect(typedAgainst(label)).toBe(typed);
    },
  );

  it("takes the marks off a label whose letters are written apart from their marks", () => {
    expect(typedAgainst("Việt".normalize("NFD"))).toBe("Viet");
  });
});

describe(collectionOf, () => {
  it("hands Ark UI each option in its order, with its value, whether it can be chosen, and its label with no marks", () => {
    const collection = collectionOf([
      { label: "Hà Nội", value: "ha-noi" },
      { disabled: true, label: "Huế", value: "hue" },
      { disabled: false, label: "Đà Nẵng", value: "da-nang" },
    ]);

    expect(collection.items).toStrictEqual([
      { disabled: false, label: "Ha Noi", value: "ha-noi" },
      { disabled: true, label: "Hue", value: "hue" },
      { disabled: false, label: "Da Nang", value: "da-nang" },
    ]);
  });
});
