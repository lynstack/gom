import assert from "node:assert/strict";
import { test } from "node:test";

import type { Extended, Prop } from "./props.ts";
import {
  extendedBy,
  interfaceBody,
  patternProp,
  propsIn,
  tableOf,
  unionsIn,
} from "./props.ts";

const SOURCE = `
type Size =
  "sm" | "md";

/** What a Thing takes. */
interface ThingProps extends Omit<ComponentProps<"button">, "children"> {
  /** The label, with an icon if the app has one. */
  readonly children: ReactNode;
  /**
   * Called with \`false\` when a person closes it,
   * for the app to set \`open\`.
   */
  readonly onOpenChange: (open: boolean) => void;
  /** Its height. \`md\` when left out. */
  readonly size?: Size | undefined;
  readonly initialFocus?: (() => HTMLElement | null) | undefined;
  readonly choice?:
    | "start"
    | "end"
    | undefined;
}

interface Other {
  readonly name: string;
}

type Ruled = Other & ({ readonly name: "a" } | { readonly name: "b" });

type Words = string & {};

/**
 * The attributes whose names start with \`data-\`, which
 * a component puts on its root element.
 */
type DataAttributes = Readonly<
  Record<\`data-\${string}\`, boolean | number | string | undefined>
>;

/** A type that holds no attributes under a prefix. */
type Named = Readonly<Record<string, string>>;

interface Marked extends DataAttributes, Record<Size, string> {
  readonly id?: string | undefined;
}

type MarkedAndRuled = Marked & ({ readonly id: "a" } | { readonly id?: "b" });

interface Held<Value extends string = string> extends DataAttributes {
  readonly value: Value;
}

type HeldAndRuled<Value extends string = string> = Held<Value> & Rule<Value>;
`;

const props = propsIn(
  interfaceBody(SOURCE, "ThingProps") ?? "",
  unionsIn(SOURCE),
);

test("the props of an interface are read in its order, and no other interface's", () => {
  assert.deepEqual(
    props.map((prop) => prop.name),
    ["children", "onOpenChange", "size", "initialFocus", "choice"],
  );
});

test("a prop is required unless it may be left out", () => {
  assert.deepEqual(
    props.map((prop) => prop.required),
    [true, true, false, false, false],
  );
});

test("a doc is read on one line, without its marks, and a prop with none says nothing", () => {
  assert.deepEqual(
    props.map((prop) => prop.says),
    [
      "The label, with an icon if the app has one.",
      "Called with `false` when a person closes it, for the app to set `open`.",
      "Its height. `md` when left out.",
      "",
      "",
    ],
  );
});

test("a type is read whole, on one line, without the undefined of a prop that may be left out or the brackets that it needed, and a union of words by its words", () => {
  assert.deepEqual(
    props.map((prop) => prop.type),
    [
      "ReactNode",
      "(open: boolean) => void",
      '"sm" | "md"',
      "() => HTMLElement | null",
      '"start" | "end"',
    ],
  );
});

test("a type that adds a rule to an interface has the body of that interface", () => {
  assert.equal(interfaceBody(SOURCE, "Ruled"), interfaceBody(SOURCE, "Other"));
  assert.match(interfaceBody(SOURCE, "Ruled") ?? "", /readonly name: string;/u);
});

test("a type that adds a rule to no interface has no body", () => {
  assert.equal(interfaceBody(SOURCE, "Words"), undefined);
});

test("an interface that a source does not declare has no body", () => {
  assert.equal(interfaceBody(SOURCE, "Missing"), undefined);
});

test("the table has a row for each prop, with what it is when left out, and writes a bar so that it ends no cell", () => {
  assert.equal(
    tableOf([
      {
        name: "size",
        required: false,
        says: "Its height.",
        type: '"sm" | "md"',
        whenLeftOut: '"md"',
      },
      { name: "label", required: true, says: "", type: "string" },
      { name: "side", required: false, says: "Where.", type: "A | B" },
    ]),
    [
      "| Prop | Type | Default | Description |",
      "| --- | --- | --- | --- |",
      '| `size` | `"sm" \\| "md"` | `"md"` | Its height. |',
      "| `label` | `string` | Required |  |",
      "| `side` | `A \\| B` | — | Where. |",
    ].join("\n"),
  );
});

test("a doc that ends in @default gives what the prop is when left out, and says the rest", () => {
  const body = `
  /**
   * How tall it is.
   *
   * @default "md"
   */
  readonly size?: Size | undefined;
  /** Whether it waits. @default \`false\` */
  readonly busy?: boolean | undefined;
  /** Its name. */
  readonly label: string;
`;
  assert.deepEqual(
    propsIn(body, new Map()).map((prop: Prop) => [
      prop.name,
      prop.says,
      prop.whenLeftOut,
    ]),
    [
      ["size", "How tall it is.", '"md"'],
      ["busy", "Whether it waits.", "false"],
      ["label", "Its name.", undefined],
    ],
  );
});

/** The name of each type that `name` of `source` extends. */
function namesExtendedBy(source: string, name: string): readonly string[] {
  return extendedBy(source, name).map((one: Extended) => one.name);
}

test("an interface extends each type it names, without what the type is given, and a type that adds a rule to it extends them too", () => {
  assert.deepEqual(extendedBy(SOURCE, "Marked"), [
    { leftOut: [], name: "DataAttributes" },
    { leftOut: [], name: "Record" },
  ]);
  assert.deepEqual(
    extendedBy(SOURCE, "MarkedAndRuled"),
    extendedBy(SOURCE, "Marked"),
  );
});

test("an interface that leaves props out of a type extends that type, and says which", () => {
  assert.deepEqual(extendedBy(SOURCE, "ThingProps"), [
    { leftOut: ["children"], name: "ComponentProps" },
  ]);
  assert.deepEqual(
    extendedBy(
      'interface Less extends Omit<\n  Whole,\n  "a" | "b"\n>, Marked {\n}',
      "Less",
    ),
    [
      { leftOut: ["a", "b"], name: "Whole" },
      { leftOut: [], name: "Marked" },
    ],
  );
});

test("a generic type that adds a rule to a generic interface has the props of that one, and extends what it extends", () => {
  assert.deepEqual(
    propsIn(interfaceBody(SOURCE, "HeldAndRuled") ?? "", unionsIn(SOURCE)).map(
      (prop) => prop.name,
    ),
    ["value"],
  );
  assert.deepEqual(namesExtendedBy(SOURCE, "HeldAndRuled"), ["DataAttributes"]);
});

test("an interface that extends nothing, and one that a source does not declare, extend no type", () => {
  assert.deepEqual(extendedBy(SOURCE, "Other"), []);
  assert.deepEqual(extendedBy(SOURCE, "Missing"), []);
});

test("a type that holds attributes under a prefix is one prop, named with a star, which may be left out and says what the type's doc does", () => {
  assert.deepEqual(patternProp(SOURCE, "DataAttributes", unionsIn(SOURCE)), {
    name: "data-*",
    required: false,
    says: "The attributes whose names start with `data-`, which a component puts on its root element.",
    type: "boolean | number | string",
  });
});

test("a type that holds no attributes under a prefix, and one that a source does not declare, is no prop", () => {
  assert.equal(patternProp(SOURCE, "Named", unionsIn(SOURCE)), undefined);
  assert.equal(patternProp(SOURCE, "Size", unionsIn(SOURCE)), undefined);
  assert.equal(patternProp(SOURCE, "Missing", unionsIn(SOURCE)), undefined);
});

const GENERIC = `
interface ChoiceProps<
  Value extends string = string,
> extends DataAttributes {
  readonly value: Value;
}

interface PairProps<First extends Record<string, unknown>, Second = First>
  extends Omit<Base<First>, "a">, DataAttributes {
  readonly first: First;
}

interface Alone<Value extends string> {
  readonly value: Value;
}
`;

test("a generic interface extends the types it names after those it takes, and none of those it takes", () => {
  assert.deepEqual(namesExtendedBy(GENERIC, "ChoiceProps"), ["DataAttributes"]);
  assert.deepEqual(namesExtendedBy(GENERIC, "PairProps"), [
    "Base",
    "DataAttributes",
  ]);
  assert.deepEqual(extendedBy(GENERIC, "Alone"), []);
});

test("another name of a union has its words, and another name of anything else has none", () => {
  const unions = unionsIn(
    'type FieldSize = Size;\ntype Node = Other;\ntype Size = "sm" | "md";',
  );
  assert.equal(unions.get("FieldSize"), '"sm" | "md"');
  assert.equal(unions.get("Node"), undefined);
});

test("a union of words is read on one line, and words that end in no semicolon are read in one pass", () => {
  assert.equal(
    unionsIn('type Size =\n  | "sm"\n  | "md";').get("Size"),
    '"sm" | "md"',
  );
  // Enough that a pattern which tries each way to split them never ends.
  assert.equal(unionsIn(`type Size =${' ""'.repeat(40)}`).size, 0);
});
