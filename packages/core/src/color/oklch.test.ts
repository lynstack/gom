import { describe, expect, it } from "vitest";

import type { Oklch } from "./oklch.ts";
import { oklchOf } from "./oklch.ts";

/** A number of a color, rounded as a test writes it. */
function rounded(value: number): number {
  return Number(value.toFixed(6));
}

/** What `oklchOf` reads of `written`, each of its numbers rounded. */
function read(written: string): Oklch | undefined {
  const color = oklchOf(written);
  return color === undefined
    ? undefined
    : {
        alpha: rounded(color.alpha),
        chroma: rounded(color.chroma),
        hue: rounded(color.hue),
        lightness: rounded(color.lightness),
      };
}

describe(oklchOf, () => {
  it("reads a lightness, a chroma and a hue in degrees, with an alpha of 1", () => {
    expect(read("oklch(0.52 0.2 25)")).toStrictEqual({
      alpha: 1,
      chroma: 0.2,
      hue: 25,
      lightness: 0.52,
    });
  });

  it.each([
    ["oklch(52% 0.2 25)", 0.52],
    ["oklch(100% 0.2 25)", 1],
    ["oklch(5.2e-1 0.2 25)", 0.52],
    ["oklch(+.52 0.2 25)", 0.52],
    ["oklch(none 0.2 25)", 0],
    ["oklch(1.2 0.2 25)", 1],
    ["oklch(120% 0.2 25)", 1],
    ["oklch(-0.2 0.2 25)", 0],
  ])("reads the lightness of %s as %d", (written, lightness) => {
    expect(read(written)?.lightness).toBe(lightness);
  });

  it.each([
    ["oklch(0.5 100% 25)", 0.4],
    ["oklch(0.5 25% 25)", 0.1],
    ["oklch(0.5 150% 25)", 0.6],
    ["oklch(0.5 2E-1 25)", 0.2],
    ["oklch(0.5 none 25)", 0],
    ["oklch(0.5 -0.1 25)", 0],
    ["oklch(0.5 0.7 25)", 0.7],
  ])("reads the chroma of %s as %d", (written, chroma) => {
    expect(read(written)?.chroma).toBe(chroma);
  });

  it.each([
    ["oklch(0.5 0.1 25deg)", 25],
    ["oklch(0.5 0.1 100grad)", 90],
    ["oklch(0.5 0.1 3.14159265rad)", 180],
    ["oklch(0.5 0.1 0.25turn)", 90],
    ["oklch(0.5 0.1 -90)", -90],
    ["oklch(0.5 0.1 -0.25turn)", -90],
    ["oklch(0.5 0.1 450)", 450],
    ["oklch(0.5 0.1 none)", 0],
  ])("reads the hue of %s as %d degrees", (written, hue) => {
    expect(read(written)?.hue).toBe(hue);
  });

  it.each([
    ["oklch(0 0 0 / 50%)", 0.5],
    ["oklch(0 0 0 / .5)", 0.5],
    ["oklch(0 0 0/0.5)", 0.5],
    ["oklch(0 0 0 / 5e-1)", 0.5],
    ["oklch(0 0 0 / none)", 0],
    ["oklch(0 0 0 / 150%)", 1],
    ["oklch(0 0 0 / 1.5)", 1],
    ["oklch(0 0 0 / -0.5)", 0],
  ])("reads the alpha of %s as %d", (written, alpha) => {
    expect(read(written)?.alpha).toBe(alpha);
  });

  it.each([
    "OKLCH(0.52 0.2 25)",
    "Oklch(0.52 0.2 25DEG)",
    " oklch( 0.52  0.2  25 ) ",
    "oklch(0.52\n0.2\t25)",
  ])("reads %j, in capitals or spaced out", (written) => {
    expect(read(written)).toStrictEqual({
      alpha: 1,
      chroma: 0.2,
      hue: 25,
      lightness: 0.52,
    });
  });

  it("reads none in capitals", () => {
    expect(read("oklch(NONE None none / NONE)")).toStrictEqual({
      alpha: 0,
      chroma: 0,
      hue: 0,
      lightness: 0,
    });
  });

  it.each([
    "oklch(0.5 0.1)",
    "oklch(0.5 0.1 20 0.5)",
    "oklch(0.5, 0.1, 20)",
    "oklch(50 % 0.1 20)",
    "oklch(0.5 0.1 20%)",
    "oklch(0.5 0.1 20px)",
    "oklch(0.5deg 0.1 20)",
    "oklch(0.5 0.1turn 20)",
    "oklch(0.5 0.1 20 / 50deg)",
    "oklch(0.5 0.1 20 / )",
    "oklch(0.5 0.1 20 none)",
    "oklch(nonenone 0.1 20)",
    "oklch(1. 0.1 20)",
    "oklch(1.2.3 0.1 20)",
    "oklch(1e 0.1 20)",
    "oklch(0.5 0.1 20) ;",
    "xoklch(0.5 0.1 20)",
    "oklch(from red l c h)",
    "oklch(calc(0.5) 0.1 20)",
    "oklch(var(--l) 0.1 20)",
    "oklab(0.5 0 0)",
    "#ffffff",
  ])("reads nothing of %j, written another way", (written) => {
    expect(oklchOf(written)).toBeUndefined();
  });
});
