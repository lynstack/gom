import { describe, expect, it } from "vitest";
import { collectionOf } from "./select-collection.ts";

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
