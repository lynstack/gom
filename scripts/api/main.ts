/**
 * Checks that the public API of each package, the declarations that its
 * build writes for each entry without their comments, is the one that
 * `api/<package>.d.ts` keeps, so that every change to a public type shows
 * in a diff. The packages must be built first.
 *
 * Options:
 * - `--update`: replaces each `api/<package>.d.ts` with the API of the
 *   package, instead of comparing them.
 */
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import { parseArgs } from "node:util";
import path from "node:path";
import { spawnSync } from "node:child_process";

import type { Entry } from "./declarations.ts";
import {
  apiOf,
  arkModulesIn,
  ownModules,
  typesBySubpath,
} from "./declarations.ts";
import { packageFolders, packagesFolder, root } from "../shared/workspace.ts";
import { isRecord } from "../shared/json.ts";

const { values: options } = parseArgs({
  options: { update: { type: "boolean" } },
});

/** A package's name, and the API that its build wrote. */
interface Built {
  readonly name: string;
  readonly api: string;
}

/**
 * The declarations of the built file `file`, followed by those of each
 * module of its package that they take from, under the path it is written
 * by, each once: an entry's API is all that it hands on.
 *
 * @throws {Error} When a module that the declarations name is not built.
 */
function declarationsOf(file: string): string {
  const read = new Map<string, string>();
  const waiting = [file];
  for (let next = waiting.shift(); next !== undefined; next = waiting.shift()) {
    if (!read.has(next)) {
      if (!existsSync(next)) {
        throw new Error(`${path.relative(root, next)} is missing.`);
      }
      const declarations = readFileSync(next, "utf8");
      read.set(next, declarations);
      const folder = path.dirname(next);
      waiting.push(
        ...ownModules(declarations).map((module: string) =>
          path.join(folder, module.replace(/\.js$/u, ".d.ts")),
        ),
      );
    }
  }
  return [...read]
    .map(([module, declarations]: readonly [string, string]) =>
      module === file
        ? declarations.trimEnd()
        : `// ./${path.relative(path.dirname(file), module).replace(/\.d\.ts$/u, "")}\n${declarations.trimEnd()}`,
    )
    .join("\n\n");
}

/**
 * The package in `folder`, with its API.
 *
 * @throws {Error} When the package has no name, or is not built.
 */
function builtIn(folder: string): Built {
  const manifest: unknown = JSON.parse(
    readFileSync(path.join(folder, "package.json"), "utf8"),
  );
  const fields = isRecord(manifest) ? manifest : {};
  const { name } = fields;
  if (typeof name !== "string") {
    throw new TypeError(`${folder} has no name.`);
  }
  const entries = [...typesBySubpath(fields["exports"])].map(
    ([subpath, types]: readonly [string, string]): Entry => {
      const file = path.join(folder, types);
      if (!existsSync(file)) {
        throw new Error(`${name} is not built: ${types} is missing.`);
      }
      return { declarations: declarationsOf(file), subpath };
    },
  );
  return { api: apiOf(name, entries), name };
}

/** The file that keeps the API of the package `name`, such as `api/gom-core.d.ts`. */
function keptFile(name: string): string {
  return path.join(root, "api", `${name.replace(/^@[^/]+\//u, "")}.d.ts`);
}

/**
 * Whether the file of `built` keeps its API, or, with `--update`, writes
 * it there. If not, writes how they differ, using the folder `temporary`
 * for the API it has.
 */
function keepsApi(built: Built, temporary: string): boolean {
  const kept = keptFile(built.name);
  if (options.update === true) {
    writeFileSync(kept, built.api);
    return true;
  }
  if (existsSync(kept) && readFileSync(kept, "utf8") === built.api) {
    return true;
  }
  const current = path.join(temporary, path.basename(kept));
  writeFileSync(current, built.api);
  spawnSync("git", ["diff", "--no-index", "--", kept, current], {
    stdio: "inherit",
  });
  return false;
}

const temporary = mkdtempSync(path.join(os.tmpdir(), "gom-api-"));
let changed: readonly string[] = [];
try {
  changed = packageFolders()
    .map((folder: string) => builtIn(path.join(packagesFolder, folder)))
    .filter((built: Built) => !keepsApi(built, temporary))
    .map((built: Built) => built.name);
} finally {
  rmSync(temporary, { force: true, recursive: true });
}
const fromArk = packageFolders().flatMap((folder: string) => {
  const built = builtIn(path.join(packagesFolder, folder));
  return arkModulesIn(built.api).map(
    (module: string) => `${built.name} takes a type from ${module}`,
  );
});
if (fromArk.length > 0) {
  throw new Error(
    `A public type names Ark UI, whose major version would then break an app:\n${fromArk.join("\n")}`,
  );
}
if (changed.length > 0) {
  throw new Error(
    `The API of ${changed.join(", ")} differs from api/<package>.d.ts: review the difference above, then run pnpm api --update.`,
  );
}
