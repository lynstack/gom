/**
 * `oklch()` as CSS Color 4 writes it: a lightness and a chroma, each a
 * number or a percentage; a hue, a number of degrees or an angle; and an
 * alpha after a slash, a number or a percentage, or none. Each may be
 * `none`.
 */

/** A color in OKLCH, as CSS holds one once it has read it. */
interface Oklch {
  /** 0 to 1: 1 when the color names none. */
  readonly alpha: number;
  /** 0 and up: 0.4 is what CSS writes as 100%. */
  readonly chroma: number;
  /** In degrees, as written: under 0 or past 360 for a hue written so. */
  readonly hue: number;
  /** 0 to 1. */
  readonly lightness: number;
}

/**
 * A number as CSS writes one: a sign or none, digits with a fraction or
 * without, or a fraction alone, and an exponent or none; never `1.` or
 * `1.2.3`.
 */
const NUMBER = String.raw`[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?`;
const LEADING_NUMBER = new RegExp(`^${NUMBER}`, "u");
const SHARE = String.raw`${NUMBER}%?|none`;
const OKLCH = new RegExp(
  String.raw`^oklch\(\s*(?<lightness>${SHARE})\s+(?<chroma>${SHARE})\s+(?<hue>${NUMBER}(?:deg|grad|rad|turn)?|none)\s*(?:\/\s*(?<alpha>${SHARE})\s*)?\)$`,
  "u",
);

const PERCENT = 100;

/** The chroma that CSS writes as 100%. */
const FULL_CHROMA = 0.4;

const HALF_TURN_DEGREES = 180;

/** How many degrees one of each unit of an angle is. */
const DEGREES: Readonly<Record<string, number>> = {
  deg: 1,
  grad: 0.9,
  rad: HALF_TURN_DEGREES / Math.PI,
  turn: 360,
};

/** The number that `written` starts with, whatever unit follows it. */
function numberOf(written: string): number {
  return Number(LEADING_NUMBER.exec(written)?.[0]);
}

/**
 * A lightness, a chroma or an alpha as written: `none` is 0, as CSS shows
 * a component that is missing, and a percentage is that share of `whole`.
 */
function shareOf(written: string, whole: number): number {
  if (written === "none") {
    return 0;
  }
  const value = numberOf(written);
  return written.endsWith("%") ? (value / PERCENT) * whole : value;
}

/** A hue as written, in degrees: a number alone is in degrees, and `none` is 0. */
function degreesOf(written: string): number {
  if (written === "none") {
    return 0;
  }
  const unit = /[a-z]+$/u.exec(written)?.[0] ?? "deg";
  return numberOf(written) * (DEGREES[unit] ?? 1);
}

/** `value` held between 0 and `most`, as CSS clamps a component when it reads it. */
function clamped(value: number, most: number): number {
  return Math.min(most, Math.max(0, value));
}

/**
 * The color that `written` writes with `oklch()`, in capitals or not, or
 * nothing when it is written any other way: with commas, with `calc()` or
 * `var()`, or from another color (`oklch(from …)`). A lightness and an
 * alpha are clamped to 0 and 1, and a chroma to 0, as CSS clamps them.
 */
function oklchOf(written: string): Oklch | undefined {
  const groups = OKLCH.exec(written.trim().toLowerCase())?.groups;
  if (groups === undefined) {
    return undefined;
  }
  const { alpha, chroma = "", hue = "", lightness = "" } = groups;
  return {
    alpha: alpha === undefined ? 1 : clamped(shareOf(alpha, 1), 1),
    chroma: clamped(shareOf(chroma, FULL_CHROMA), Infinity),
    hue: degreesOf(hue),
    lightness: clamped(shareOf(lightness, 1), 1),
  };
}

export { oklchOf };
export type { Oklch };
