/**
 * Every prop that a caller may give a component: those that its props
 * declare, and those of what they extend, wherever it is declared.
 */
import type { Extended, Prop } from "./props.ts";
import {
  extendedBy,
  interfaceBody,
  patternProp,
  propsIn,
  tableOf,
  unionsIn,
} from "./props.ts";

/** Where the types are declared, and how one of them is shown. */
interface Declared {
  /** The text of each module where a type may be declared. */
  readonly sources: readonly string[];
  /** The types that are shown as their words (`unionsIn`). */
  readonly unions: ReadonlyMap<string, string>;
}

/** Whether `prop` stands for every attribute under a prefix, `data-*`. */
function isPattern(prop: Prop): boolean {
  return prop.name.endsWith("*");
}

/** `props` with each name once, its first, and the attributes under a prefix last. */
function eachOnce(props: readonly Prop[]): readonly Prop[] {
  const first = props.filter(
    (prop: Prop, at: number) =>
      props.findIndex((one: Prop) => one.name === prop.name) === at,
  );
  return [
    ...first.filter((prop: Prop) => !isPattern(prop)),
    ...first.filter((prop: Prop) => isPattern(prop)),
  ];
}

/** The prop of `type` where it holds attributes under one prefix, as `DataAttributes` holds every `data-*`. */
function patternsOf(type: string, declared: Declared): readonly Prop[] {
  return declared.sources
    .map((source: string) => patternProp(source, type, declared.unions))
    .filter((prop: Prop | undefined) => prop !== undefined)
    .slice(0, 1);
}

/** The props of `type` that an interface which extends it takes. */
function takenOf(type: Extended, declared: Declared): readonly Prop[] {
  return (everyPropOf(type.name, declared) ?? []).filter(
    (prop: Prop) => !type.leftOut.includes(prop.name),
  );
}

/**
 * Every prop that a caller may give `name`, an interface or a type that
 * adds a rule to one: its own first, then those of each interface it
 * extends, without those it leaves out, then the attributes it holds
 * under a prefix. A prop that both declare is its own. What it takes of a type that no source declares,
 * as the attributes of a native element, is not among them. Nothing when
 * no source declares it.
 */
function everyPropOf(
  name: string,
  declared: Declared,
): readonly Prop[] | undefined {
  const source = declared.sources.find(
    (one: string) => interfaceBody(one, name) !== undefined,
  );
  if (source === undefined) {
    return undefined;
  }
  const extended = extendedBy(source, name);
  return eachOnce(
    [
      propsIn(interfaceBody(source, name) ?? "", declared.unions),
      extended.flatMap((type: Extended) => takenOf(type, declared)),
      extended.flatMap((type: Extended) => patternsOf(type.name, declared)),
    ].flat(),
  );
}

/** What `sources`, the text of each module, declare. */
function declaredIn(sources: readonly string[]): Declared {
  return { sources, unions: unionsIn(sources.join("\n")) };
}

/** The table of every prop that a caller may give `name`, or nothing when no source declares it. */
function propsTableOf(name: string, declared: Declared): string | undefined {
  const props = everyPropOf(name, declared);
  return props === undefined ? undefined : tableOf(props);
}

export { declaredIn, everyPropOf, propsTableOf };
export type { Declared };
