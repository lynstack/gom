/**
 * Colors as the design tokens write them, and how far apart two of them
 * read: what the tests of a theme stand on.
 *
 * A color is six-digit hex, or OKLCH as CSS Color 4 writes it, with an
 * alpha or without: `oklch(0.52 0.2 25)`, `oklch(52% 0.2 25deg)`,
 * `oklch(1 0 0 / 10%)`, `oklch(0.9 none none)`. Any other form is not
 * read, among them a named color, `rgb()`, `calc()`, `var()` and a color
 * made from another (`oklch(from …)`): `isColor` is false of it, and the
 * rest throw.
 */

import { oklchOf } from "./oklch.ts";

/** A color's three sRGB channels: red, green and blue. */
type Rgb = readonly [number, number, number];

/** A color as written: its channels, as 8-bit sRGB or as linear light, and its alpha. */
type Parsed = (
  | { readonly hex: Rgb }
  /** Outside 0 to 1 for a color that sRGB cannot show. */
  | { readonly linear: Rgb }
) & { readonly alpha: number };

const BYTE = 255;
const HEX_DIGITS = 2;
const HEX_RADIX = 16;
const HALF_TURN_DEGREES = 180;
const CUBE = 3;

/** The transfer function of sRGB (IEC 61966-2-1), between linear light and an encoded channel. */
const SRGB = {
  encodedLimit: 0.04045,
  gamma: 2.4,
  linearLimit: 0.0031308,
  offset: 0.055,
  scale: 1.055,
  slope: 12.92,
} as const;

/** Björn Ottosson's matrices, from Oklab to the cone responses and from those to linear sRGB. */
const CONES = {
  long: { blueYellow: 0.2158037573, greenRed: 0.3963377774 },
  medium: { blueYellow: -0.0638541728, greenRed: -0.1055613458 },
  short: { blueYellow: -1.291485548, greenRed: -0.0894841775 },
} as const;
const LINEAR = {
  blue: { long: -0.0041960863, medium: -0.7034186147, short: 1.707614701 },
  green: { long: -1.2684380046, medium: 2.6097574011, short: -0.3413193965 },
  red: { long: 4.0767416621, medium: -3.3077115913, short: 0.2309699292 },
} as const;

/** What each channel adds to the relative luminance that WCAG defines. */
const LUMINANCE = { blue: 0.0722, green: 0.7152, red: 0.2126 } as const;

const HEX = /^#(?<digits>[0-9a-f]{6})$/iu;

/** A linear-light channel as an 8-bit sRGB one, held within what sRGB shows. */
function toByte(linear: number): number {
  const value = Math.min(1, Math.max(0, linear));
  return Math.round(
    BYTE *
      (value <= SRGB.linearLimit
        ? SRGB.slope * value
        : SRGB.scale * value ** (1 / SRGB.gamma) - SRGB.offset),
  );
}

/** An 8-bit sRGB channel as linear light. */
function toLinear(byte: number): number {
  const value = byte / BYTE;
  return value <= SRGB.encodedLimit
    ? value / SRGB.slope
    : ((value + SRGB.offset) / SRGB.scale) ** SRGB.gamma;
}

/** The linear-light sRGB channels of an OKLCH color. */
function oklchToLinear(lightness: number, chroma: number, hue: number): Rgb {
  const angle = (hue * Math.PI) / HALF_TURN_DEGREES;
  const greenRed = chroma * Math.cos(angle);
  const blueYellow = chroma * Math.sin(angle);
  const cone = (weights: {
    readonly blueYellow: number;
    readonly greenRed: number;
  }): number =>
    (lightness +
      weights.greenRed * greenRed +
      weights.blueYellow * blueYellow) **
    CUBE;
  const long = cone(CONES.long);
  const medium = cone(CONES.medium);
  const short = cone(CONES.short);
  const channel = (weights: {
    readonly long: number;
    readonly medium: number;
    readonly short: number;
  }): number =>
    weights.long * long + weights.medium * medium + weights.short * short;
  return [channel(LINEAR.red), channel(LINEAR.green), channel(LINEAR.blue)];
}

/** @throws {Error} For a color that is neither six-digit hex nor OKLCH. */
function parse(color: string): Parsed {
  const written = color.trim();
  const digits = HEX.exec(written)?.groups?.["digits"];
  if (digits !== undefined) {
    const byte = (at: number): number =>
      Number.parseInt(digits.slice(at, at + HEX_DIGITS), HEX_RADIX);
    return {
      alpha: 1,
      hex: [byte(0), byte(HEX_DIGITS), byte(HEX_DIGITS + HEX_DIGITS)],
    };
  }
  const oklch = oklchOf(written);
  if (oklch === undefined) {
    throw new Error(`Not a color this helper reads: ${color}`);
  }
  return {
    alpha: oklch.alpha,
    linear: oklchToLinear(oklch.lightness, oklch.chroma, oklch.hue),
  };
}

/** The 8-bit sRGB channels of a parsed color, whatever its alpha. */
function channels(parsed: Parsed): Rgb {
  if ("hex" in parsed) {
    return parsed.hex;
  }
  const [red, green, blue] = parsed.linear;
  return [toByte(red), toByte(green), toByte(blue)];
}

/**
 * The 8-bit sRGB channels of a color that hides what is under it.
 *
 * @throws {Error} For a color with an alpha under 1: what it shows depends
 *   on the surface, so lay it over one with `over` first.
 */
function opaque(color: string): Rgb {
  const parsed = parse(color);
  if (parsed.alpha < 1) {
    throw new Error(
      `${color} lets its surface through: lay it over one with over() first.`,
    );
  }
  return channels(parsed);
}

/** How far past sRGB a channel may reach and still be shown as written: OKLCH's rounding. */
const GAMUT_SLACK = 0.0005;

/**
 * Whether every screen shows `color` as written: one in hex always; one in
 * OKLCH when sRGB holds it, else a wide-gamut screen shows what a contrast
 * measured here does not.
 *
 * @throws {Error} For a color that is neither six-digit hex nor OKLCH.
 */
function inSrgbGamut(color: string): boolean {
  const parsed = parse(color);
  return (
    "hex" in parsed ||
    parsed.linear.every(
      (channel: number) =>
        channel >= -GAMUT_SLACK && channel <= 1 + GAMUT_SLACK,
    )
  );
}

/** The alpha that `color` is written with, 0 to 1: 1 when it names none. */
function alphaOf(color: string): number {
  return parse(color).alpha;
}

/**
 * `color` laid over `surface` as a page blends them, in hex: at `alpha`
 * (0 to 1) when given, as Tailwind's `bg-primary/12` asks, else at the
 * alpha it is written with.
 *
 * @throws {Error} For a color that is neither six-digit hex nor OKLCH, and
 *   for a surface that lets its own surface through.
 */
function over(color: string, surface: string, alpha?: number): string {
  const top = parse(color);
  const bottom = opaque(surface);
  const share = alpha ?? top.alpha;
  return `#${channels(top)
    .map((channel: number, at: number) =>
      Math.round(share * channel + (1 - share) * (bottom[at] ?? 0))
        .toString(HEX_RADIX)
        .padStart(HEX_DIGITS, "0"),
    )
    .join("")}`;
}

/** Whether `color` is written in a form this module reads. */
function isColor(color: string): boolean {
  try {
    parse(color);
    return true;
  } catch {
    return false;
  }
}

/**
 * Whether two colors show the same, allowing one step in each channel for
 * the rounding of OKLCH.
 *
 * @throws {Error} For a color this module does not read, or one with an
 *   alpha under 1.
 */
function sameColor(one: string, other: string): boolean {
  const first = opaque(one);
  return opaque(other).every(
    (channel: number, at: number) => Math.abs(channel - (first[at] ?? 0)) <= 1,
  );
}

/** The relative luminance that WCAG gives 8-bit sRGB channels, 0 to 1. */
function luminance([red, green, blue]: Rgb): number {
  return (
    LUMINANCE.red * toLinear(red) +
    LUMINANCE.green * toLinear(green) +
    LUMINANCE.blue * toLinear(blue)
  );
}

/** What WCAG adds to each luminance, for the light a screen reflects. */
const FLARE = 0.05;

/**
 * The WCAG contrast ratio between two colors, 1 to 21, either way round.
 *
 * @throws {Error} For a color this module does not read, or one with an
 *   alpha under 1.
 */
function contrast(one: string, other: string): number {
  const first = luminance(opaque(one));
  const second = luminance(opaque(other));
  return (Math.max(first, second) + FLARE) / (Math.min(first, second) + FLARE);
}

export { alphaOf, contrast, inSrgbGamut, isColor, over, sameColor };
