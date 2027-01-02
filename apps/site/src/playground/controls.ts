import { declaredIn, everyPropOf } from "@scripts/docs/every-prop.ts";
import { readFileSync, readdirSync } from "node:fs";
import type { Control } from "@/playground/control.ts";
import type { Declared } from "@scripts/docs/every-prop.ts";
import type { Prop } from "@scripts/docs/props.ts";
import path from "node:path";

/**
 * The sources of the React package and of the core, from where the site
 * is built, which declare the props of the components and the types of
 * their variants: each written whole, so that the build of the site
 * sees which folders it reads.
 */
const FOLDERS: readonly string[] = [
  path.join(process.cwd(), "../../packages/react/src"),
  path.join(process.cwd(), "../../packages/core/src"),
];

/** A module that declares props or the type of a variant: no test, no case, no example. */
const DECLARES = /^(?!.*(?:\.test|\.cases|examples\/)).*\.tsx?$/u;

/** A type that is a union of words: `"sm" | "md"`. */
const WORDS = /^"[^"]*"(?: \| "[^"]*")*$/u;

/** The kind of control that sets a prop of each type that is no union of words. */
const KIND_OF: Readonly<Record<string, Control["kind"]>> = {
  ReactNode: "text",
  boolean: "flag",
  number: "number",
  string: "text",
};

/** What a playground sets that is no `<Name>Props`: a toast is shown by a function, whose options they are. */
const OPTIONS: Readonly<Record<string, string>> = { toast: "ToastOptions" };

let read: Declared | undefined;

/** What the modules that declare props or the type of a variant declare, read once for the whole build. */
function declared(): Declared {
  read ??= declaredIn(
    FOLDERS.flatMap((folder: string) =>
      readdirSync(folder, { encoding: "utf8", recursive: true })
        .filter((file: string) => DECLARES.test(file))
        .map((file: string) => readFileSync(path.join(folder, file), "utf8")),
    ),
  );
  return read;
}

/** The name of the props of the component `name`, `TextFieldProps` for `text-field`, or of the options that stand for them. */
function propsNameOf(name: string): string {
  const words = name
    .split("-")
    .map((word: string) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`);
  return OPTIONS[name] ?? `${words.join("")}Props`;
}

/** The control that sets `prop`, or none for a prop of a type that no control sets. */
function controlOf(prop: Prop): readonly Control[] {
  const { name, type } = prop;
  // A doc writes a word as code writes it, in quotes: `@default "md"`.
  const whenLeftOut = prop.whenLeftOut?.replaceAll('"', "");
  if (WORDS.test(type)) {
    const options = type
      .split(" | ")
      .map((word: string) => word.replaceAll('"', ""));
    return [{ kind: "choice", name, options, whenLeftOut }];
  }
  const kind = KIND_OF[type];
  return kind === undefined ? [] : [{ kind, name, options: [], whenLeftOut }];
}

/**
 * The controls that the props of the component `name`, `text-field`,
 * give its playground, in the order its source declares them: one for
 * each prop that is a union of words, a boolean, a number or text. They
 * are read as the table of its props is, by the same parser, when the
 * site is built.
 */
function controlsOf(name: string): readonly Control[] {
  return (everyPropOf(propsNameOf(name), declared()) ?? []).flatMap(
    (prop: Prop) => controlOf(prop),
  );
}

export { controlsOf };
