/**
 * The props of a component, read from its source as text: the members of
 * the interface that its props are, each with its doc. The docs show them
 * as a table, so that a prop's doc is written once, where it is declared.
 */

import { endOf, partsOf } from "./brackets.ts";

/** One prop of a component. */
interface Prop {
  readonly name: string;
  /** Whether a caller must give it. */
  readonly required: boolean;
  /** What its doc says, on one line, without its `@default`. */
  readonly says: string;
  /** What it is when a caller leaves it out, as its doc's `@default` writes it: nothing when the doc has none. */
  readonly whenLeftOut?: string | undefined;
  /** Its type, on one line, without the `undefined` of a prop that may be left out. */
  readonly type: string;
}

/**
 * The interface whose props `type name` of `source` takes, where it is
 * one with a rule added, `type name = Base & Rule`: the first it names.
 * Either may be generic, `type name<Value> = Base<Value> & Rule<Value>`.
 */
function baseOf(source: string, name: string): string | undefined {
  return new RegExp(
    String.raw`\btype ${name}(?:<[^>]*>)? =\s*(?<base>\w+)(?:<[^>]*>)?\s*&`,
    "u",
  ).exec(source)?.groups?.["base"];
}

/**
 * What is between the braces of `interface name` in `source`, or of the
 * interface that `type name` adds a rule to, as `type name = Base &
 * Rule`. Nothing when it declares neither.
 */
function interfaceBody(source: string, name: string): string | undefined {
  const declared = new RegExp(
    String.raw`\binterface ${name}\b[^{]*\{`,
    "u",
  ).exec(source);
  if (declared === null) {
    const base = baseOf(source, name);
    return base === undefined ? undefined : interfaceBody(source, base);
  }
  const open = declared.index + declared[0].length;
  return source.slice(open, endOf(source, open, "}"));
}

/**
 * What follows the name of an interface, `written`, without the types
 * that a generic one takes: `<Value extends string> extends Base` is
 * ` extends Base`. Those types are no type that the interface extends.
 */
function withoutTypeParameters(written: string): string {
  const open = written.search(/\S/u);
  return written.charAt(open) === "<"
    ? written.slice(endOf(written, open + 1, ">") + 1)
    : written;
}

/** A type that an interface extends. */
interface Extended {
  /** The names of the props that the interface does not take of it. */
  readonly leftOut: readonly string[];
  readonly name: string;
}

/**
 * What an interface extends, as `written`: `Omit<Base, "a" | "b">` is
 * `Base` without `a` and `b`, and `Base<Value>` is `Base`.
 */
function extendedOf(written: string): Extended {
  const { left, name, omitted } =
    /^\s*Omit<\s*(?<omitted>\w+)(?:<[^>]*>)?\s*,(?<left>[^>]*)>|^\s*(?<name>\w+)/u.exec(
      written,
    )?.groups ?? {};
  return {
    leftOut: (left ?? "")
      .split("|")
      .map((one: string) => one.replaceAll(/[\s"]/gu, ""))
      .filter((one: string) => one !== ""),
    name: omitted ?? name ?? "",
  };
}

/**
 * Each type that `interface name` of `source` extends, or that the
 * interface which `type name` adds a rule to does, with the props that
 * it leaves out of it. None when it declares neither, or extends
 * nothing.
 */
function extendedBy(source: string, name: string): readonly Extended[] {
  const declared = new RegExp(
    String.raw`\binterface ${name}\b(?<heritage>[^{]*)\{`,
    "u",
  ).exec(source);
  if (declared === null) {
    const base = baseOf(source, name);
    return base === undefined ? [] : extendedBy(source, base);
  }
  const heritage = withoutTypeParameters(
    declared.groups?.["heritage"] ?? "",
  ).replace(/^\s*extends\b/u, "");
  return partsOf(heritage, ",")
    .map((one: string) => extendedOf(one))
    .filter((one: Extended) => one.name !== "");
}

/**
 * Each type of `source` that is a union of words, `"sm" | "md"`, by its
 * name: a prop of that type is shown as the words a caller may write. A
 * type that is another name of one of them, `type FieldSize = Size`, has
 * its words.
 */
function unionsIn(source: string): ReadonlyMap<string, string> {
  const unions = new Map<string, string>();
  for (const declared of source.matchAll(
    /\btype (?<name>\w+) =(?<value>(?:\s*(?:\|\s*)?"[^"]*")+);/gu,
  )) {
    const { name = "", value = "" } = declared.groups ?? {};
    unions.set(name, oneLine(value).replace(/^\| /u, ""));
  }
  for (const declared of source.matchAll(
    /\btype (?<name>\w+) = (?<other>\w+);/gu,
  )) {
    const { name = "", other = "" } = declared.groups ?? {};
    const words = unions.get(other);
    if (words !== undefined) {
      unions.set(name, words);
    }
  }
  return unions;
}

/** `text` on one line, with one space wherever it had more, or a break. */
function oneLine(text: string): string {
  return text.replaceAll(/\s+/gu, " ").trim();
}

/** What a doc comment says, without its marks, on one line. */
function saysOf(comment: string): string {
  return oneLine(
    comment
      .replace(/^\/\*\*/u, "")
      .replace(/\*\/$/u, "")
      .replaceAll(/^\s*\* ?/gmu, ""),
  );
}

/** The `@default` that ends a doc, with what it says the prop is when left out. */
const DEFAULT = /\s*@default\s+(?<value>\S.*)$/u;

/** What the doc that says `said` gives as the prop's value when it is left out, by its `@default`. */
function whenLeftOutOf(said: string): string | undefined {
  return DEFAULT.exec(said)?.groups?.["value"]?.replaceAll(/^`|`$/gu, "");
}

/** `type` without the brackets around the whole of it, which a union with `undefined` needed. */
function unwrapped(type: string): string {
  const whole = type.startsWith("(") && endOf(type, 1, ")") === type.length - 1;
  return whole ? type.replaceAll(/^\(|\)$/gu, "") : type;
}

/** The type of a prop as the docs show it. */
function shownType(
  written: string,
  optional: boolean,
  unions: ReadonlyMap<string, string>,
): string {
  const type = oneLine(written).replace(/^\| /u, "");
  const given = optional ? type.replace(/ \| undefined$/u, "") : type;
  return unions.get(given) ?? unwrapped(given);
}

/**
 * The props that the body of an interface declares, in its order. A
 * member with no doc says nothing.
 *
 * @param unions The types that are shown as their words (`unionsIn`).
 */
function propsIn(
  body: string,
  unions: ReadonlyMap<string, string>,
): readonly Prop[] {
  const props: Prop[] = [];
  const member =
    /(?<doc>\/\*\*(?:(?!\*\/)[\s\S])*\*\/\s*)?readonly (?<name>\w+)(?<optional>\?)?:/gu;
  for (const found of body.matchAll(member)) {
    const { doc = "", name = "", optional } = found.groups ?? {};
    const from = found.index + found[0].length;
    const type = body.slice(from, endOf(body, from, ";"));
    const said = saysOf(doc.trim());
    props.push({
      name,
      required: optional === undefined,
      says: said.replace(DEFAULT, ""),
      type: shownType(type, optional !== undefined, unions),
      whenLeftOut: whenLeftOutOf(said),
    });
  }
  return props;
}

/**
 * The prop that stands for every attribute `type name` of `source` holds
 * under one prefix, declared as ``Record<`data-${string}`, Value>``: it
 * is named with a star, `data-*`, may be left out, and says what the doc
 * of the type does. Nothing when `source` declares no such type.
 *
 * @param unions The types that are shown as their words (`unionsIn`).
 */
function patternProp(
  source: string,
  name: string,
  unions: ReadonlyMap<string, string>,
): Prop | undefined {
  const declared = new RegExp(
    String.raw`(?<doc>/\*\*(?:(?!\*/)[\s\S])*\*/\s*)?\btype ${name} =[^;]*?\bRecord<\s*\x60(?<prefix>[^\x60$]*)\$\{string\}\x60\s*,(?<type>[^>;]*)>`,
    "u",
  ).exec(source);
  if (declared === null) {
    return undefined;
  }
  const { doc = "", prefix = "", type = "" } = declared.groups ?? {};
  return {
    name: `${prefix}*`,
    required: false,
    says: saysOf(doc.trim()),
    type: shownType(type, true, unions),
  };
}

/** `text` as a cell of a Markdown table holds it. */
function cellOf(text: string): string {
  return text.replaceAll("|", String.raw`\|`);
}

/** What the table shows of `prop` when a caller leaves it out: its default, that it is required, or a dash. */
function defaultCellOf(prop: Prop): string {
  if (prop.required) {
    return "Required";
  }
  return prop.whenLeftOut === undefined
    ? "—"
    : `\`${cellOf(prop.whenLeftOut)}\``;
}

/** The table of `props` in Markdown, a row for each. */
function tableOf(props: readonly Prop[]): string {
  const rows = props.map(
    (prop: Prop) =>
      `| \`${prop.name}\` | \`${cellOf(prop.type)}\` | ${defaultCellOf(prop)} | ${cellOf(prop.says)} |`,
  );
  return [
    "| Prop | Type | Default | Description |",
    "| --- | --- | --- | --- |",
    ...rows,
  ].join("\n");
}

export { extendedBy, interfaceBody, patternProp, propsIn, tableOf, unionsIn };
export type { Extended, Prop };
