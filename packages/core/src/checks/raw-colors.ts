/**
 * What a component's source must not write: a color that is no token, and
 * the `dark:` variant. The tokens carry both schemes, so either one draws
 * a color that no theme chose.
 */

const PALETTE = String.raw`black|white|(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d+`;

/** A color written as itself: a CSS value, or a color of Tailwind's palette. */
const RAW_COLOR = new RegExp(
  [
    String.raw`(?<![\w/&])#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b`,
    String.raw`\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(`,
    String.raw`\b(?:bg|text|border|ring|fill|stroke|shadow|from|via|to|outline|decoration|accent|caret|divide|placeholder)-(?:${PALETTE})\b`,
  ].join("|"),
  "u",
);

/**
 * The `dark:` variant in a class, alone or after other variants: `dark:`
 * with what it applies to right after it, which a property named `dark`
 * never has.
 */
const DARK_VARIANT = /(?<![\w-])dark:(?=[\w[!*@-])/u;

/** A line of a source that breaks a rule: its number, from 1, and its text. */
interface Line {
  readonly number: number;
  readonly text: string;
}

function linesThatMatch(source: string, pattern: Readonly<RegExp>): Line[] {
  return source
    .split("\n")
    .map((text: string, at: number): Line => ({ number: at + 1, text }))
    .filter((line: Line) => pattern.test(line.text));
}

/** Each line of `source` that writes a color as itself instead of a token. */
function rawColorLines(source: string): readonly Line[] {
  return linesThatMatch(source, RAW_COLOR);
}

/** Each line of `source` that writes the `dark:` variant. */
function darkVariantLines(source: string): readonly Line[] {
  return linesThatMatch(source, DARK_VARIANT);
}

export { darkVariantLines, rawColorLines };
export type { Line };
