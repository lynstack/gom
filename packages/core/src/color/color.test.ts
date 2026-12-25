import { describe, expect, it } from "vitest";

import {
  alphaOf,
  contrast,
  inSrgbGamut,
  isColor,
  over,
  sameColor,
} from "./color.ts";

/** A color at an alpha over a surface, and the hex that a page shows for it. */
interface Blend {
  readonly alpha: number;
  readonly blended: string;
  readonly color: string;
  readonly surface: string;
}

describe(contrast, () => {
  it.each([
    ["#000000", "#ffffff", 21],
    ["#ffffff", "#ffffff", 1],
    ["oklch(0 0 0)", "oklch(1 0 0)", 21],
    ["#767676", "#ffffff", 4.54],
  ])("between %s and %s is %d:1, either way round", (one, other, ratio) => {
    expect(contrast(one, other)).toBeCloseTo(ratio, 2);
    expect(contrast(other, one)).toBeCloseTo(ratio, 2);
  });

  // Pairs of the first two themes, each checked against a second
  // implementation that does not round to 8 bits: they agree to the tenth.
  it.each([
    ["#ffffff", "oklch(0.486 0.088 175)", 6.1],
    ["oklch(0.303 0.038 174)", "oklch(0.972 0.011 101)", 12.2],
    ["oklch(0.494 0.029 164)", "oklch(0.997 0.005 95)", 6],
    ["oklch(0.259 0.039 176)", "oklch(0.803 0.099 174)", 8.7],
    ["oklch(1 0 0)", "oklch(0.46 0.2 282)", 7.8],
    ["oklch(0.614 0.024 163)", "oklch(0.997 0.005 95)", 3.7],
  ])("between %s and %s is about %d:1", (one, other, ratio) => {
    expect(contrast(one, other)).toBeCloseTo(ratio, 1);
  });

  it.each([
    "red",
    "#fff",
    "rgb(0 0 0)",
    "oklch(0.5 0.1)",
    "x#ffffff",
    "#ffffff;}",
    "xoklch(0.5 0.1 20)",
    "oklch(0.5 0.1 20);}",
    "oklch(0.5 0.1 20x)",
    "oklch(1.2.3 0 0)",
    "oklch(. . .)",
    "oklch(1. 0 0)",
    "oklch(0.5 0.1 20 /)",
    "oklch(0.5 0.1 20 / x)",
    "oklch(0.5 0.1 20 0.5)",
  ])("refuses %j, written otherwise", (color) => {
    expect(() => contrast(color, "#ffffff")).toThrow(
      `Not a color this helper reads: ${color}`,
    );
  });

  it.each([" #ffffff ", " oklch(1 0 0) ", "oklch( 1  0  0 )", "#FFFFFF"])(
    "reads %j, spaced out or in capitals",
    (color) => {
      expect(contrast(color, "#000000")).toBeCloseTo(21, 2);
    },
  );

  it.each([
    ["oklch(1 0 0 / 50%)", "#000000", "oklch(1 0 0 / 50%)"],
    ["#000000", "oklch(1 0 0 / 0.5)", "oklch(1 0 0 / 0.5)"],
  ])(
    "refuses %s against %s: %s has no contrast of its own",
    (one, other, translucent) => {
      expect(() => contrast(one, other)).toThrow(
        `${translucent} lets its surface through: lay it over one with over() first.`,
      );
    },
  );

  it("takes a color with an alpha of 1 for one that hides its surface", () => {
    expect(contrast("oklch(1 0 0 / 100%)", "oklch(0 0 0 / 1)")).toBeCloseTo(
      21,
      2,
    );
  });
});

describe(sameColor, () => {
  it("takes a color in OKLCH and in hex for the same, one step apart in each channel", () => {
    expect(sameColor("oklch(1 0 0)", "#ffffff")).toBe(true);
    expect(sameColor("#ffffff", "#fefefe")).toBe(true);
    expect(sameColor("#ffffff", "#fdfdfd")).toBe(false);
    expect(sameColor("#ffffff", "#fffffd")).toBe(false);
    expect(sameColor("#fdffff", "#ffffff")).toBe(false);
  });

  it.each([
    ["oklch(0.628 0.2577 29.23)", "#ff0000"],
    ["oklch(0.8664 0.2948 142.5)", "#00ff00"],
    ["oklch(0.452 0.3132 264.05)", "#0000ff"],
    ["oklch(0.6 0.1 200)", "#0d9298"],
  ])("reads %s as %s", (oklch, hex) => {
    expect(sameColor(oklch, hex)).toBe(true);
  });
});

describe("oklch() as CSS Color 4 writes it", () => {
  it.each([
    "oklch(62.8% 0.2577 29.23)",
    "oklch(0.628 0.2577 0.081194turn)",
    "oklch(0.628 0.2577 -330.77)",
    "OKLCH(+6.28e-1 2.577E-1 29.23DEG)",
  ])("is read: %s is red", (color) => {
    expect(sameColor(color, "#ff0000")).toBe(true);
  });

  it.each([
    ["oklch(1 none none)", "#ffffff"],
    ["oklch(0.6 25% 200)", "#0d9298"],
    ["oklch(-0.2 0 0)", "#000000"],
  ])("is read: %s is %s", (color, same) => {
    expect(sameColor(color, same)).toBe(true);
  });

  it.each([
    "oklch(0.5, 0.1, 20)",
    "oklch(0.5 0.1 20%)",
    "oklch(from red l c h)",
    "oklch(calc(0.5) 0 0)",
    "oklch(var(--l) 0 0)",
    "oklab(0.5 0 0)",
  ])("is not read as %j, which the error says", (color) => {
    expect(isColor(color)).toBe(false);
    expect(() => alphaOf(color)).toThrow(
      `Not a color this helper reads: ${color}`,
    );
  });
});

describe(isColor, () => {
  it.each([
    ["#0a7d64", true],
    ["oklch(0.5 0.12 175)", true],
    ["oklch(.5 0 0)", true],
    ["oklch(0 0 0 / 50%)", true],
    ["oklch(0 0 0 / .5)", true],
    ["oklch(0 0 0/0.5)", true],
    ["oklch(1.2.3 0 0)", false],
    ["oklch(0 0 0 / 50 %)", false],
    ["red", false],
  ])("takes %j for a color: %s", (color, is) => {
    expect(isColor(color)).toBe(is);
  });
});

describe(alphaOf, () => {
  it.each([
    ["#000000", 1],
    ["oklch(0.5 0.1 20)", 1],
    ["oklch(0.15 0.01 260 / 55%)", 0.55],
    ["oklch(0.15 0.01 260 / 0.55)", 0.55],
    ["oklch(0 0 0 / 0)", 0],
    ["oklch(0 0 0 / 100%)", 1],
  ])("reads the alpha of %s as %d", (color, alpha) => {
    expect(alphaOf(color)).toBeCloseTo(alpha, 10);
  });
});

describe(inSrgbGamut, () => {
  it.each([
    ["#ff0000", true],
    ["oklch(0.628 0.2577 29.23)", true],
    ["oklch(0.5 0.09 175)", true],
    ["oklch(0.5 0.12 175)", false],
    ["oklch(0.5 0.3 264)", false],
    ["oklch(0.965 0.045 80)", false],
    // CSS clamps a lightness past 1 to 1 when it reads it: white.
    ["oklch(1.2 0 0)", true],
  ])("holds %s in sRGB: %s", (color, holds) => {
    expect(inSrgbGamut(color)).toBe(holds);
  });

  it("refuses a color it does not read", () => {
    expect(() => inSrgbGamut("red")).toThrow(
      "Not a color this helper reads: red",
    );
  });
});

describe(over, () => {
  it.each<Blend>([
    { alpha: 0.1, blended: "#e6e6e6", color: "#000000", surface: "#ffffff" },
    { alpha: 0.15, blended: "#d9d9d9", color: "#000000", surface: "#ffffff" },
    { alpha: 0.9, blended: "#19866f", color: "#00785f", surface: "#ffffff" },
    { alpha: 1, blended: "#ff0000", color: "#ff0000", surface: "#00ff00" },
    { alpha: 0, blended: "#00ff00", color: "#ff0000", surface: "#00ff00" },
    {
      alpha: 0.5,
      blended: "#808080",
      color: "oklch(1 0 0)",
      surface: "#000000",
    },
    {
      alpha: 0.12,
      blended: "#e2ede7",
      color: "oklch(0.486 0.088 175)",
      surface: "oklch(0.997 0.005 95)",
    },
  ])(
    "lays $color at $alpha over $surface as $blended",
    ({ alpha, blended, color, surface }: Blend) => {
      expect(over(color, surface, alpha)).toBe(blended);
    },
  );

  it.each([
    ["oklch(1 0 0 / 10%)", "#000000", "#1a1a1a"],
    ["oklch(0 0 0 / 0.5)", "#ffffff", "#808080"],
    ["#ff0000", "#00ff00", "#ff0000"],
  ])(
    "lays %s over %s at the alpha it is written with, as %s",
    (color, surface, blended) => {
      expect(over(color, surface)).toBe(blended);
    },
  );

  it("takes the alpha it is given over the one the color is written with", () => {
    expect(over("oklch(0 0 0 / 10%)", "#ffffff", 0.5)).toBe("#808080");
  });

  it("refuses a surface that lets its own surface through", () => {
    expect(() => over("#000000", "oklch(1 0 0 / 50%)", 0.5)).toThrow(
      "oklch(1 0 0 / 50%) lets its surface through: lay it over one with over() first.",
    );
  });

  it("gives a tint that the contrast of a theme is measured on", () => {
    const tint = over("oklch(0.486 0.088 175)", "oklch(0.997 0.005 95)", 0.12);

    expect(contrast("oklch(0.486 0.088 175)", tint)).toBeCloseTo(5.1, 1);
  });
});
