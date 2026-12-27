/**
 * The public API of a package as one text: the declarations of each of its
 * entries, without their comments, under the subpath that an app imports
 * it by.
 */

import { isRecord } from "../shared/json.ts";

/** One entry of a package: its subpath, such as `./color`, and its declarations. */
interface Entry {
  readonly subpath: string;
  readonly declarations: string;
}

/**
 * The file of declarations that each subpath of `exports` names, by
 * subpath. An entry with no `types`, such as `./package.json`, has none.
 */
function typesBySubpath(exports: unknown): ReadonlyMap<string, string> {
  const entries = isRecord(exports) ? Object.entries(exports) : [];
  return new Map(
    entries.flatMap(([subpath, target]: readonly [string, unknown]) => {
      const types = isRecord(target) ? target["types"] : undefined;
      return typeof types === "string" ? [[subpath, types] as const] : [];
    }),
  );
}

/** Declarations without their doc comments and their source map. */
function withoutComments(declarations: string): string {
  return declarations
    .replaceAll(/^\s*\/\*\*[\s\S]*?\*\/\n/gmu, "")
    .replaceAll(/^\/\/[#@] .*\n?/gmu, "");
}

/**
 * The API of the package `name` with these entries, in the order of their
 * subpaths, so that adding one moves no other.
 */
function apiOf(name: string, entries: readonly Entry[]): string {
  return entries
    .toSorted((one: Entry, other: Entry) =>
      one.subpath.localeCompare(other.subpath, "en"),
    )
    .map(
      (entry: Entry) =>
        `// ${name}${entry.subpath.slice(1)}\n${withoutComments(entry.declarations).trimEnd()}\n`,
    )
    .join("\n");
}

/**
 * The modules of its own package that `declarations` import or export
 * from, as they write them, each once: `./dialog-body.js`. What an entry
 * takes from such a module is part of its API.
 */
function ownModules(declarations: string): readonly string[] {
  const named = [...declarations.matchAll(/\bfrom\s+"(?<module>\.[^"]+)"/gu)].map(
    (match: Readonly<RegExpExecArray>) => match.groups?.["module"] ?? "",
  );
  return [...new Set(named)];
}

/**
 * A module of Ark UI, whose types change with its major version, where
 * declarations take from it: after `from`, and after an `import` that
 * names nothing, which a build leaves for a module whose types it used
 * and dropped, or that is a type's own, `import("…")`.
 */
const ARK_UI =
  /\b(?:from\s+|import\s*\(?\s*)["'](?<module>@(?:ark-ui|zag-js)\/[^"']+)["']/gu;

/**
 * Each module of Ark UI that `api` takes a type from, once, empty when it
 * takes none: a type of Ark UI in a public API would break an app when
 * Ark UI's major version changes.
 */
function arkModulesIn(api: string): readonly string[] {
  const named = [...api.matchAll(ARK_UI)].map(
    (match: Readonly<RegExpExecArray>) => match.groups?.["module"] ?? "",
  );
  return [...new Set(named)];
}

export { apiOf, arkModulesIn, ownModules, typesBySubpath };
export type { Entry };
