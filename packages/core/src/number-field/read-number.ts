/**
 * A number as a person writes it in their language, read and written:
 * `1.500.000` and `1,5` in Vietnamese. What is typed is never rounded,
 * never brought within the range, and never guessed at where it could be
 * read in two ways: it is a number, or there is a reason why it is none.
 */
import { digitsOf, escaped, marksOf, plainMarks } from "./number-marks.ts";
import type { Marks } from "./number-marks.ts";

/** Why what was typed is not a number that the field takes. */
type NumberProblem = "decimals" | "max" | "min" | "not-a-number";

/** What a number is read and written by. */
interface NumberRules {
  /** The language that the number is written in, as a BCP 47 tag: `"vi-VN"`. It gives the marks of thousands and of decimals. */
  readonly locale: string;
  /** How many digits may follow the decimal mark. */
  readonly maxDecimals: number;
  /** The smallest number, and none when left out. */
  readonly min?: number | undefined;
  /** The largest number, and none when left out. */
  readonly max?: number | undefined;
  /** What stands around the number in the field, such as `kg`, which a person may type or paste with it. */
  readonly affixes?: readonly (string | undefined)[] | undefined;
}

/** What was read: a number, or why it is none. Neither for a text that is empty. */
interface NumberRead {
  readonly problem?: NumberProblem | undefined;
  readonly value?: number | undefined;
}

/** The most digits that a number of JavaScript holds without changing one. */
const MOST_DIGITS = 15;

/** What a person types for a minus sign, and what languages write. */
const MINUS = /^[-−–]\s*/u;

/** `text` without one of `affixes` at its start and at its end, in any case. */
function bare(text: string, affixes: NumberRules["affixes"]): string {
  let left = text;
  for (const affix of affixes ?? []) {
    const word = escaped(affix?.trim() ?? "");
    if (word !== "") {
      left = left
        .replace(new RegExp(`^${word}`, "iu"), "")
        .replace(new RegExp(`${word}$`, "iu"), "")
        .trim();
    }
  }
  return left;
}

/** Why `value`, which was read from `digits`, is not one that `rules` take. */
function problemOf(
  value: number,
  digits: string,
  rules: NumberRules,
): NumberProblem | undefined {
  const [, decimals = ""] = digits.split(".");
  if (decimals.replace(/0+$/u, "").length > rules.maxDecimals) {
    return "decimals";
  }
  if (value < (rules.min ?? -Infinity)) {
    return "min";
  }
  return value > (rules.max ?? Infinity) ? "max" : undefined;
}

/** What was read, `value` from `digits`, as `rules` take it. */
function checked(
  value: number,
  digits: string,
  rules: NumberRules,
): NumberRead {
  const problem = problemOf(value, digits, rules);
  return problem === undefined ? { value } : { problem };
}

/** The digits of what was typed, with a point for the decimal mark, and whether it has a minus sign, before or after what stands around it. */
function signedDigits(
  typed: string,
  marks: Marks,
  affixes: NumberRules["affixes"],
): Readonly<{ digits: string | undefined; negative: boolean }> {
  if (MINUS.test(typed)) {
    const size = bare(typed.replace(MINUS, ""), affixes);
    return { digits: digitsOf(size, marks), negative: true };
  }
  const text = bare(typed, affixes);
  return {
    digits: digitsOf(text.replace(MINUS, ""), marks),
    negative: MINUS.test(text),
  };
}

/** Whether `digits` are more than a number of JavaScript holds without changing one. */
function isTooLong(digits: string): boolean {
  return digits.replaceAll(/^0+|\./gu, "").length > MOST_DIGITS;
}

/**
 * Reads the number that a person typed or pasted, by `rules`. It may hold
 * the marks of thousands of the language, spaces in their place, and what
 * stands around it in the field.
 */
function readNumber(text: string, rules: NumberRules): NumberRead {
  const marks = marksOf(rules.locale);
  const typed = plainMarks(text, marks);
  if (typed === "") {
    return {};
  }
  const { digits, negative } = signedDigits(typed, marks, rules.affixes);
  if (digits === undefined || isTooLong(digits)) {
    return { problem: "not-a-number" };
  }
  const size = Number(digits);
  return checked(negative && size !== 0 ? -size : size, digits, rules);
}

/** Writes `value` as the language writes it, with its marks of thousands. Nothing for `undefined`. */
function writeNumber(
  value: number | undefined,
  rules: Pick<NumberRules, "locale" | "maxDecimals">,
): string {
  return value === undefined
    ? ""
    : new Intl.NumberFormat(rules.locale, {
        maximumFractionDigits: rules.maxDecimals,
      }).format(value);
}

/** Writes `value` as a program reads it, with a point and no mark of thousands: what a form submits. Nothing for `undefined`. */
function plainNumber(value: number | undefined): string {
  return value === undefined
    ? ""
    : new Intl.NumberFormat("en-US", {
        maximumFractionDigits: MOST_DIGITS,
        useGrouping: false,
      }).format(value);
}

export { plainNumber, readNumber, writeNumber };
export type { NumberProblem, NumberRead, NumberRules };
