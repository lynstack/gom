/** How a language writes a number. */
interface Marks {
  /** How many digits stand between two marks of thousands: 3, or 2 in India. The last group has 3 in every language. */
  readonly between: number;
  readonly decimal: string;
  /** Its ten digits, from zero. */
  readonly digits: readonly string[];
  /** The mark of thousands. It is a space where the language writes any kind of space. */
  readonly group: string;
}

/** A number that shows every mark of a language: two marks of thousands, and a decimal one. */
const SHOWS_MARKS = 12_345_678.5;

/** The digits of a group, where a language says nothing else. */
const A_GROUP = 3;

/** The digits of 0 to 9. */
const DIGITS: readonly number[] = [...Array.from({ length: 10 }).keys()];

/** What tells the way of a text, which some languages write beside a sign. */
const DIRECTION = /[\u061C\u200E\u200F]/gu;

/** The marks of `locale`, read off a number that it wrote. */
function marksOf(locale: string): Marks {
  const format = new Intl.NumberFormat(locale);
  const parts = format.formatToParts(SHOWS_MARKS);
  const of = (type: string): readonly string[] =>
    parts
      .filter((part: Readonly<Intl.NumberFormatPart>) => part.type === type)
      .map((part: Readonly<Intl.NumberFormatPart>) => part.value);
  const [group = ""] = of("group");
  const [decimal = "."] = of("decimal");
  const [, second] = of("integer");
  return {
    between: second?.length ?? A_GROUP,
    decimal,
    digits: DIGITS.map((digit: number) => format.format(digit)),
    group: /\s/u.test(group) ? " " : group,
  };
}

/** `text` for a pattern to hold as it is. */
function escaped(text: string): string {
  return text.replaceAll(/[$()*+.?[\\\]^{|}]/gu, String.raw`\$&`);
}

/** `text` in the digits 0 to 9, with one kind of space and one kind of apostrophe. */
function plainMarks(text: string, marks: Marks): string {
  return text
    .replaceAll(DIRECTION, "")
    .replaceAll(/\p{Nd}/gu, (digit: string) =>
      marks.digits.includes(digit)
        ? String(marks.digits.indexOf(digit))
        : digit,
    )
    .replaceAll(/\s/gu, " ")
    .replaceAll(/['’]/gu, marks.group === "’" ? "’" : "'")
    .trim();
}

/** Whether `text` is a whole number with `group` for its marks of thousands, each where the language writes it. */
function isGrouped(text: string, group: string, marks: Marks): boolean {
  const mark = escaped(group);
  const { between } = marks;
  const pattern = `^[1-9]\\d{0,${between - 1}}(?:${mark}\\d{${between}})*${mark}\\d{${A_GROUP}}$`;
  return group !== "" && new RegExp(pattern, "u").test(text);
}

/** `text`, a whole number, without its marks of thousands: those of the language, or spaces. Nothing where one is out of its place. */
function ungrouped(text: string, marks: Marks): string | undefined {
  const group = [marks.group, " "].find((mark: string) =>
    isGrouped(text, mark, marks),
  );
  const digits = group === undefined ? text : text.replaceAll(group, "");
  return /^\d*$/u.test(digits) ? digits : undefined;
}

/**
 * The digits of `text`, which has no sign, with a point for the decimal
 * mark. A point and a comma are each taken for a decimal mark where they
 * cannot be one of thousands: `1.5` is one and a half in Vietnamese too,
 * where `1.500` is fifteen hundred.
 */
function digitsOf(text: string, marks: Marks): string | undefined {
  const [first = "", decimals = "", ...rest] = text.split(marks.decimal);
  const whole = ungrouped(first, marks);
  if (
    whole !== undefined &&
    rest.length === 0 &&
    /^\d*$/u.test(decimals) &&
    `${whole}${decimals}` !== ""
  ) {
    return `${whole}.${decimals}`;
  }
  return /^\d*[.,]\d+$/u.test(text) ? text.replace(",", ".") : undefined;
}

export { digitsOf, escaped, marksOf, plainMarks };
export type { Marks };
