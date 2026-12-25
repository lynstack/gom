import { describe, expect, it } from "vitest";

import { darkVariantLines, rawColorLines } from "./raw-colors.ts";

describe(rawColorLines, () => {
  it.each([
    ['base: "bg-[#0f6f5c] text-card"', "a hex in a class"],
    ['const ink = "#fff";', "a short hex"],
    ['fill: "oklch(0.45 0.082 174)"', "an OKLCH value"],
    ['color: "rgb(12 32 26 / 50%)"', "an rgb value"],
    ['base: "bg-emerald-600"', "a color of Tailwind's palette"],
    ['base: "hover:text-white"', "white"],
  ])("finds %s: %s", (text: string) => {
    expect(rawColorLines(`const first = 1;\n${text}`)).toStrictEqual([
      { number: 2, text },
    ]);
  });

  it.each([
    ['base: "bg-primary text-primary-foreground hover:bg-primary/90"'],
    ['base: "border-transparent outline-ring"'],
    ['href="#top"'],
    ['const id = "item-#12";'],
  ])("leaves %s", (text: string) => {
    expect(rawColorLines(text)).toStrictEqual([]);
  });
});

describe(darkVariantLines, () => {
  it("finds the variant, alone or after another", () => {
    const source = 'a: "dark:bg-card",\nb: "hover:dark:bg-card",\nc: "bg-card"';

    expect(darkVariantLines(source)).toStrictEqual([
      { number: 1, text: 'a: "dark:bg-card",' },
      { number: 2, text: 'b: "hover:dark:bg-card",' },
    ]);
  });

  it("leaves a property named dark", () => {
    expect(
      darkVariantLines('dark: values,\nreadonly dark: string;\n{ dark: "x" }'),
    ).toStrictEqual([]);
  });

  it("leaves a word that only ends in dark", () => {
    expect(darkVariantLines('title: "semidark: a scheme"')).toStrictEqual([]);
  });
});
