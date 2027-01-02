import { describe, expect, it } from "vitest";
import { plainNumber, readNumber, writeNumber } from "./read-number.ts";
import type { NumberRules } from "./read-number.ts";

/** A price in đồng: whole, from 0 to fifty million. */
const PRICE: NumberRules = {
  affixes: [undefined, "đ"],
  locale: "vi-VN",
  max: 50_000_000,
  maxDecimals: 0,
  min: 0,
};

/** A weight, with two decimals. */
const WEIGHT: NumberRules = {
  affixes: ["", "kg"],
  locale: "vi-VN",
  maxDecimals: 2,
};

/** A number with two decimals and no end, as `locale` writes it. */
function as(locale: string): NumberRules {
  return { locale, maxDecimals: 2 };
}

describe(readNumber, () => {
  it.each([
    ["1500000", PRICE, 1_500_000],
    ["1.500.000", PRICE, 1_500_000],
    ["  1.500.000đ ", PRICE, 1_500_000],
    ["1.500.000 Đ", PRICE, 1_500_000],
    ["1 500 000", PRICE, 1_500_000],
    ["007", PRICE, 7],
    ["0", PRICE, 0],
    ["1,5", WEIGHT, 1.5],
    ["1.5", WEIGHT, 1.5],
    ["12.50 kg", WEIGHT, 12.5],
    ["12,5000", WEIGHT, 12.5],
    [",5", WEIGHT, 0.5],
    [".5", WEIGHT, 0.5],
    ["1,", WEIGHT, 1],
    ["0.25", WEIGHT, 0.25],
    ["1.500", WEIGHT, 1500],
    ["1.500,25", WEIGHT, 1500.25],
    ["-5", WEIGHT, -5],
    ["− 5 kg", WEIGHT, -5],
    ["–1.500", WEIGHT, -1500],
    ["-0", WEIGHT, 0],
  ] as const)(
    "reads %j in Vietnamese",
    (text: string, rules: NumberRules, value: number) => {
      expect(readNumber(text, rules)).toStrictEqual({ value });
    },
  );

  it.each([
    ["en-US", "1,5", 1.5],
    ["en-US", "1,500", 1500],
    ["en-US", "1,500.25", 1500.25],
    ["fr-FR", "1 234,5", 1234.5],
    ["fr-FR", "1\u202F234,5", 1234.5],
    ["de-CH", "1'234.5", 1234.5],
    ["en-IN", "12,34,567.5", 1_234_567.5],
    ["ar-EG", "١٬٢٣٤٫٥", 1234.5],
    ["sv-SE", "−1 234,5", -1234.5],
  ])("reads in %s %j", (locale: string, text: string, value: number) => {
    expect(readNumber(text, as(locale))).toStrictEqual({ value });
  });

  it("takes a prefix that is typed, before or after the sign", () => {
    const rules = { ...as("en-US"), affixes: ["$"] };

    expect(readNumber("$1,500", rules)).toStrictEqual({ value: 1500 });
    expect(readNumber("-$5", rules)).toStrictEqual({ value: -5 });
    expect(readNumber("$-5", rules)).toStrictEqual({ value: -5 });
  });

  it.each(["", "   ", "\u00A0"])(
    "reads nothing, and no problem, in %j",
    (text: string) => {
      expect(readNumber(text, PRICE)).toStrictEqual({});
    },
  );

  it.each([
    ["12abc", WEIGHT],
    ["-", WEIGHT],
    ["kg", WEIGHT],
    ["1.", WEIGHT],
    ["1,2,3", WEIGHT],
    ["1,500.5", WEIGHT],
    ["1.50.000", WEIGHT],
    ["0.500.000", WEIGHT],
    ["12 50", WEIGHT],
    ["1e5", WEIGHT],
    ["--5", WEIGHT],
    ["1234567890123456", WEIGHT],
  ] as const)(
    "takes %j for no number, and does not guess",
    (text: string, rules: NumberRules) => {
      expect(readNumber(text, rules)).toStrictEqual({
        problem: "not-a-number",
      });
    },
  );

  it.each([
    ["1,5", PRICE, "decimals"],
    ["0.125", WEIGHT, "decimals"],
    ["-5", PRICE, "min"],
    ["50.000.001", PRICE, "max"],
  ] as const)(
    "says of %j what is wrong with it, and changes nothing of it",
    (text: string, rules: NumberRules, problem: string) => {
      expect(readNumber(text, rules)).toStrictEqual({ problem });
    },
  );

  it("takes both ends, and a number of 15 digits", () => {
    expect(readNumber("0", PRICE)).toStrictEqual({ value: 0 });
    expect(readNumber("50000000", PRICE)).toStrictEqual({ value: 50_000_000 });
    expect(readNumber("123456789012345", WEIGHT)).toStrictEqual({
      value: 123_456_789_012_345,
    });
  });
});

describe(writeNumber, () => {
  it("writes as the language does, and nothing for no number", () => {
    expect(writeNumber(1_500_000, PRICE)).toBe("1.500.000");
    expect(writeNumber(1234.5, as("en-US"))).toBe("1,234.5");
    expect(writeNumber(undefined, PRICE)).toBe("");
  });

  it.each([
    "vi-VN",
    "en-US",
    "en-IN",
    "fr-FR",
    "de-CH",
    "ar-EG",
    "sv-SE",
    "fa",
  ])("writes in %s what is read as the same number", (locale: string) => {
    for (const value of [-1_234_567.25, -5, 0, 12.5, 1234, 987_654_321]) {
      const written = writeNumber(value, as(locale));

      expect(readNumber(written, as(locale))).toStrictEqual({ value });
    }
  });
});

describe(plainNumber, () => {
  it.each([
    [1_500_000, "1500000"],
    [1.5, "1.5"],
    [-1e-7, "-0.0000001"],
    [undefined, ""],
  ])("writes %j for a program as %j", (value, text) => {
    expect(plainNumber(value)).toBe(text);
  });
});
