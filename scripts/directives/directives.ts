/**
 * Whether the build kept `"use client"` at the top of each module that
 * starts with it. A framework reads the directive from the file that an
 * app imports, so one that the build drops turns a component that holds
 * state into one that a server tries to run.
 */

/** A source module of a package, and what the build wrote for it. */
interface Module {
  /** The source, by its path from the root of the repository. */
  readonly source: string;
  readonly sourceText: string;
  /** The built file, by its path from the root of the repository. */
  readonly built: string;
  /** Nothing when the build wrote no such file. */
  readonly builtText: string | undefined;
}

/** The directive as the first statement of a module, after any comments. */
const DIRECTIVE =
  /^(?:\s|\/\*(?:[^*]|\*(?!\/))*\*\/|\/\/[^\n]*\n)*(?<quote>["'])use client\k<quote>/u;

/** Whether the module `text` starts with `"use client"`. */
function startsWithDirective(text: string): boolean {
  return DIRECTIVE.test(text);
}

/**
 * One line for each module of `modules` whose source starts with
 * `"use client"` and whose built file does not, or was not written.
 */
function lostDirectives(modules: readonly Module[]): readonly string[] {
  return modules
    .filter((module: Module) => startsWithDirective(module.sourceText))
    .flatMap((module: Module): readonly string[] => {
      if (module.builtText === undefined) {
        return [
          `${module.source} starts with "use client", and the build wrote no ${module.built}.`,
        ];
      }
      return startsWithDirective(module.builtText)
        ? []
        : [
            `${module.source} starts with "use client", and ${module.built} does not.`,
          ];
    });
}

/** An entry of a package: the subpath an app imports, and the file its build wrote for it. */
interface Entry {
  /** The subpath, as `./button`. */
  readonly subpath: string;
  /** The built file, by its path from the root of the repository. */
  readonly built: string;
  readonly builtText: string;
}

/** The names that a built module exports with `export { … }`, each as an app imports it. */
function exportedNames(text: string): readonly string[] {
  const names: string[] = [];
  for (const found of text.matchAll(/\bexport\s*\{(?<names>[^}]*)\}/gu)) {
    for (const written of (found.groups?.["names"] ?? "").split(",")) {
      const name =
        written
          .trim()
          .split(/\s+as\s+/u)
          .pop() ?? "";
      if (name !== "") {
        names.push(name);
      }
    }
  }
  return names;
}

/**
 * One line for each entry of `entries` that starts with `"use client"`
 * and hands on a recipe. A framework turns every export of such a module
 * into something that only the browser can call, so a server could not
 * call the recipe, which holds nothing of the browser.
 */
function recipesBehindDirective(entries: readonly Entry[]): readonly string[] {
  return entries
    .filter((entry: Entry) => startsWithDirective(entry.builtText))
    .flatMap((entry: Entry) =>
      exportedNames(entry.builtText)
        .filter((name: string) => name.endsWith("Recipe"))
        .map(
          (name: string) =>
            `${entry.built} (${entry.subpath}) starts with "use client" and exports ${name}, which a server could then not call.`,
        ),
    );
}

export { lostDirectives, recipesBehindDirective, startsWithDirective };
export type { Entry, Module };
