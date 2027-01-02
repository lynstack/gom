import assert from "node:assert/strict";
import { test } from "node:test";

import { declaredIn } from "./every-prop.ts";
import { tiedAndUntold } from "./tied-props.ts";

const SHARED = `
interface Shared {
  readonly label: string;
  readonly closeLabel?: string | undefined;
}

type CloseRule =
  | { readonly closeLabel: string; readonly onClose: (by: string) => void }
  | { readonly closeLabel?: undefined };
`;

/** The source of \`ThingProps\`, whose base declares \`own\` beside what it extends. */
function thing(own: string): string {
  return `
interface ThingBaseProps<Row> extends Shared {
  ${own}
}

/** What a Thing takes. */
type ThingProps<Row, Kind extends object = object> = ThingBaseProps<
  Row
> &
  CloseRule;
`;
}

/** What is told of the sources when the base declares `own`. */
function toldOf(own: string): readonly string[] {
  const declared = declaredIn([SHARED, thing(own)]);
  return tiedAndUntold(declared);
}

test("a prop that a rule names and the base does not declare is told, with the type and the base", () => {
  assert.deepEqual(toldOf(""), [
    "ThingProps: a rule names the prop onClose, and ThingBaseProps does not declare it, so no table shows it",
  ]);
});

test("a prop that the base declares itself, or takes of what it extends, is not", () => {
  const own = "readonly onClose?: ((by: string) => void) | undefined;";

  assert.deepEqual(toldOf(own), []);
});

test("a rule added to what is no interface is not read: no table is written of that type", () => {
  const less = 'type LessProps = Omit<ThingProps, "label"> & CloseRule;';
  const declared = declaredIn([SHARED, less]);

  assert.deepEqual(tiedAndUntold(declared), []);
});
