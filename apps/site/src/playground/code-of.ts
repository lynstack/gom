import type { Control, Value, Values } from "@/playground/control.ts";

/** One run of the code of a playground, in one color. */
interface Run {
  /** What it is, which gives its color as the docs color code: a tag, the sign between a prop and its value, a string, or anything else. */
  readonly kind: "equals" | "plain" | "string" | "tag";
  readonly text: string;
}

/** What a playground writes of its component beside the props it sets. */
interface Written {
  /** The props that the playground sets by hand, each as it is written: `onCheckedChange={setChecked}`. */
  readonly fixed: readonly string[];
  /** What stands between the tags when it is no text that a control sets: `<PlusIcon />`. Nothing for a component with no children. */
  readonly inside?: string | undefined;
  /** The name of the component, `Button`, or of the function that `called` says it is. */
  readonly tag: string;
  /** Whether what the playground shows is a function that an app calls with its options, as `toast` is, and no component. */
  readonly called?: boolean | undefined;
}

/** The longest line that the code keeps whole: a longer one gives each prop a line. */
const LONGEST = 64;

const PLAIN = "plain";

/** A prop and its value as runs: its name, the sign, and the value as a string. */
function stringProp(name: string, value: string): readonly Run[] {
  return [
    { kind: PLAIN, text: name },
    { kind: "equals", text: "=" },
    { kind: "string", text: `"${value}"` },
  ];
}

/** A flag as runs: its name alone when it is on, and its name with `false` when it is off. */
function flagProp(name: string, on: boolean): readonly Run[] {
  return on
    ? [{ kind: PLAIN, text: name }]
    : [
        { kind: PLAIN, text: name },
        { kind: "equals", text: "=" },
        { kind: PLAIN, text: "{false}" },
      ];
}

/** A number as runs: its name, the sign, and the number in braces. */
function numberProp(name: string, value: number): readonly Run[] {
  return [
    { kind: PLAIN, text: name },
    { kind: "equals", text: "=" },
    { kind: PLAIN, text: `{${value}}` },
  ];
}

/** The runs of the prop `name` that is `value`, by the kind of the value. */
function writtenProp(name: string, value: Value): readonly Run[] {
  if (typeof value === "boolean") {
    return flagProp(name, value);
  }
  return typeof value === "number"
    ? numberProp(name, value)
    : stringProp(name, value);
}

/**
 * The prop that `control` sets to `value`, as runs, or none where the
 * prop is left out: text that is empty, a choice or a flag that is what
 * the prop is when left out, off for a flag whose doc names nothing,
 * and `children`, which stand between the tags.
 */
function propOf(
  control: Control,
  value: Value | undefined,
): readonly (readonly Run[])[] {
  if (control.name === "children" || value === undefined || value === "") {
    return [];
  }
  if (String(value) === (control.whenLeftOut ?? "false")) {
    return [];
  }
  return [writtenProp(control.name, value)];
}

/** The runs of `props`, each after a space, or on a line of its own when `broken`. */
function laidOut(
  props: readonly (readonly Run[])[],
  broken: boolean,
): readonly Run[] {
  return props.flatMap((prop: readonly Run[]) => [
    { kind: PLAIN, text: broken ? "\n  " : " " },
    ...prop,
  ]);
}

/** How the opening tag ends, and what follows it: the children and the closing tag, or nothing for a component with none. */
function endOf(
  written: Written,
  children: string | undefined,
  broken: boolean,
): readonly Run[] {
  const inside = children ?? written.inside;
  const line = broken ? "\n" : "";
  if (inside === undefined) {
    return [{ kind: PLAIN, text: `${broken ? line : " "}/>` }];
  }
  return [
    { kind: PLAIN, text: `${line}>${broken ? "\n  " : ""}${inside}${line}</` },
    { kind: "tag", text: written.tag },
    { kind: PLAIN, text: ">" },
  ];
}

/** The text of `children` when a control sets it. */
function childrenOf(values: Values): string | undefined {
  const { children } = values;
  return typeof children === "string" ? children : undefined;
}

/** The code that `runs` are, as text. */
function textOf(runs: readonly Run[]): string {
  return runs.map((run: Run) => run.text).join("");
}

/** The call of a function with its options, as runs: `toast({ title: "Saved" })`, each option on a line of its own. */
function callOf(
  written: Written,
  controls: readonly Control[],
  values: Values,
): readonly Run[] {
  const options = controls.flatMap((control: Control): readonly Run[] => {
    const value = values[control.name];
    return value === undefined ||
      value === "" ||
      String(value) === control.whenLeftOut
      ? []
      : [
          { kind: PLAIN, text: `\n  ${control.name}: ` },
          { kind: "string", text: JSON.stringify(value) },
          { kind: PLAIN, text: "," },
        ];
  });
  return [
    { kind: "tag", text: written.tag },
    { kind: PLAIN, text: "({" },
    ...options,
    { kind: PLAIN, text: "\n});" },
  ];
}

/**
 * The JSX that renders the component of a playground with `values`, as
 * runs of one color: each prop that a control sets, in the order of
 * `controls`, then those the playground sets by hand. A prop that is
 * what the component takes when it is left out is not written. The code
 * is on one line while it is short, and gives each prop a line when it
 * is not. What is called and not rendered is written as its call.
 */
function codeOf(
  written: Written,
  controls: readonly Control[],
  values: Values,
): readonly Run[] {
  if (written.called === true) {
    return callOf(written, controls, values);
  }
  const props = [
    ...controls.flatMap((control: Control) =>
      propOf(control, values[control.name]),
    ),
    ...written.fixed.map((prop: string): readonly Run[] => [
      { kind: PLAIN, text: prop },
    ]),
  ];
  const children = childrenOf(values);
  const open: readonly Run[] = [
    { kind: PLAIN, text: "<" },
    { kind: "tag", text: written.tag },
  ];
  const whole = [
    ...open,
    ...laidOut(props, false),
    ...endOf(written, children, false),
  ];
  const broken = textOf(whole).length > LONGEST;
  return broken
    ? [...open, ...laidOut(props, true), ...endOf(written, children, true)]
    : whole;
}

export { codeOf, textOf };
export type { Run, Written };
