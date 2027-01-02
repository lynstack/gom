/**
 * The props that a rule ties together: `type Props = Base & Rule`, whose
 * `Rule` says which of them go together. A table lists those of `Base`,
 * where each has its doc, so `Base` must declare every one of them.
 */
import type { Declared } from "./every-prop.ts";
import type { Prop } from "./props.ts";
import { endOf } from "./brackets.ts";
import { everyPropOf } from "./every-prop.ts";

/** What follows `type name =` in the first of `sources` that declares it, or nothing. */
function typeBody(sources: readonly string[], name: string): string {
  const pattern = new RegExp(String.raw`\btype ${name}\b[^=]*=(?!>)`, "u");
  const source = sources.find((one: string) => pattern.test(one)) ?? "";
  const open = pattern.exec(source);
  const from = open === null ? source.length : open.index + open[0].length;
  return source.slice(from, endOf(source, from, ";"));
}

/** The name of each prop that the body of a type declares, each once. */
function namesIn(body: string): readonly string[] {
  const declarations = body.match(/\breadonly \w+\??:/gu) ?? [];
  return [
    ...new Set(
      declarations.map((one: string) =>
        one.replaceAll(/^readonly |\??:$/gu, ""),
      ),
    ),
  ];
}

/** The type `name` that `written` gives rules to, `Base & Rule`, as a problem for each prop that a rule declares and `Base` does not. */
function missingFrom(
  name: string,
  written: string,
  declared: Declared,
): readonly string[] {
  const [base = "", ...rules] = written
    .split("&")
    .map(
      (one: string) => /^\s*(?<type>\w+)/u.exec(one)?.groups?.["type"] ?? "",
    );
  const own = everyPropOf(base, declared)?.map((prop: Prop) => prop.name);
  // No interface: `Omit<Props, "a"> & Rule`, which no table is written of.
  if (own === undefined) {
    return [];
  }
  return rules
    .flatMap((rule: string) => namesIn(typeBody(declared.sources, rule)))
    .filter((prop: string) => !own.includes(prop))
    .map(
      (prop: string) =>
        `${name}: a rule names the prop ${prop}, and ${base} does not declare it, so no table shows it`,
    );
}

/** A problem for each prop that only a rule declares, of every `type <Name>Props = Base & Rule` of the sources. */
function tiedAndUntold(declared: Declared): readonly string[] {
  const pattern =
    /^type (?<name>\w+Props)(?:<[^=]*(?:=[^=;]*)?>)? =(?<written>\s*\w+(?:<[^;&]*>)?\s*&[^;{]*);/gmu;
  const problems: string[] = [];
  for (const { groups } of declared.sources.join("\n").matchAll(pattern)) {
    const { name = "", written = "" } = groups ?? {};
    problems.push(...missingFrom(name, written, declared));
  }
  return problems;
}

export { tiedAndUntold };
