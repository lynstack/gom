import { describe, expect, it } from "vitest";
import { withoutMarks } from "./without-marks.ts";

describe(withoutMarks, () => {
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
    (text: string, letters: string) => {
      expect(withoutMarks(text)).toBe(letters);
    },
  );

  it("takes the marks off letters that are written apart from their marks", () => {
    expect(withoutMarks("Việt".normalize("NFD"))).toBe("Viet");
  });
});
