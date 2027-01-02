import assert from "node:assert/strict";
import { test } from "node:test";

import { declaredIn, everyPropOf } from "./every-prop.ts";

const BASES = `
/** Any data attribute. */
type DataAttributes = Readonly<Record<\`data-\${string}\`, string>>;

interface Picking {
  /** Called with the files. */
  readonly onPick: () => void;
  /** Which files. */
  readonly accept?: string | undefined;
}

interface Shared<Value extends string = string> extends DataAttributes {
  /** The label of what is shared. */
  readonly label: string;
}
`;

const TAKING = `
interface Both<Value extends string = string>
  extends Shared<Value>, Picking, Omit<ComponentProps<"div">, "children"> {
  readonly value: Value;
  /** Its own label. */
  readonly label: string;
}

type BothRuled = Both & Rule;
`;

const LESS = `
interface Less extends Omit<Both, "value" | "onPick"> {
  readonly own: string;
}
`;

const declared = declaredIn([BASES, TAKING, LESS]);

test("the props of an interface are its own, then those of each interface it extends, from any source, each once, and its attributes under a prefix last", () => {
  const all = everyPropOf("Both", declared) ?? [];

  assert.deepEqual(
    all.map((prop) => [prop.name, prop.required, prop.says]),
    [
      ["value", true, ""],
      ["label", true, "Its own label."],
      ["onPick", true, "Called with the files."],
      ["accept", false, "Which files."],
      ["data-*", false, "Any data attribute."],
    ],
  );
});

test("a type that adds a rule to an interface has the props of that interface", () => {
  assert.deepEqual(
    everyPropOf("BothRuled", declared),
    everyPropOf("Both", declared),
  );
});

test("an interface that leaves props out of another has the rest of them, after its own", () => {
  assert.deepEqual(
    everyPropOf("Less", declared)?.map((prop) => prop.name),
    ["own", "label", "accept", "data-*"],
  );
});

test("what no source declares has no props", () => {
  assert.equal(everyPropOf("ComponentProps", declared), undefined);
});
