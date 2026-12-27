/**
 * Checks that the build of each package kept `"use client"` at the top of
 * every module whose source starts with it, and that no entry that
 * starts with it hands on a recipe, which a server must be able to call.
 * The packages must be built first.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";

import type { Entry, Module } from "./directives.ts";
import { lostDirectives, recipesBehindDirective } from "./directives.ts";
import { packageFolders, packagesFolder, root } from "../shared/workspace.ts";
import { isRecord } from "../shared/json.ts";

/** A module that the build writes: not a test, and not the cases of a component. */
const SOURCE = /(?<!\.test|\.cases)\.tsx?$/u;

/** The folder of a component's examples, which its cases draw and no entry hands on: the build writes none. */
const EXAMPLES = "examples";

/** The modules of the package in `folder`, each with the file that its build writes. */
function modulesOf(folder: string): readonly Module[] {
  const sources = path.join(folder, "src");
  if (!existsSync(sources)) {
    return [];
  }
  return readdirSync(sources, { encoding: "utf8", recursive: true })
    .filter(
      (file: string) =>
        SOURCE.test(file) && !file.split(path.sep).includes(EXAMPLES),
    )
    .map((file: string): Module => {
      const built = path.join(folder, "dist", file.replace(SOURCE, ".js"));
      return {
        built: path.relative(root, built),
        builtText: existsSync(built) ? readFileSync(built, "utf8") : undefined,
        source: path.relative(root, path.join(sources, file)),
        sourceText: readFileSync(path.join(sources, file), "utf8"),
      };
    });
}

/** The entries of the package in `folder` that are modules: each subpath of its `exports` with the file it names. */
function entriesOf(folder: string): readonly Entry[] {
  const manifest: unknown = JSON.parse(
    readFileSync(path.join(folder, "package.json"), "utf8"),
  );
  const exported = isRecord(manifest) ? manifest["exports"] : undefined;
  return Object.entries(isRecord(exported) ? exported : {}).flatMap(
    ([subpath, target]: readonly [string, unknown]): readonly Entry[] => {
      const file = isRecord(target) ? target["default"] : undefined;
      const built = typeof file === "string" ? path.join(folder, file) : "";
      return existsSync(built)
        ? [
            {
              built: path.relative(root, built),
              builtText: readFileSync(built, "utf8"),
              subpath,
            },
          ]
        : [];
    },
  );
}

const folders = packageFolders().map((folder: string) =>
  path.join(packagesFolder, folder),
);

const lost = lostDirectives(
  folders.flatMap((folder: string) => modulesOf(folder)),
);

if (lost.length > 0) {
  throw new Error(
    `The build lost "use client" in ${lost.length} module(s):\n${lost.join("\n")}`,
  );
}

const hidden = recipesBehindDirective(
  folders.flatMap((folder: string) => entriesOf(folder)),
);

if (hidden.length > 0) {
  throw new Error(
    `${hidden.length} recipe(s) that a server cannot call:\n${hidden.join("\n")}`,
  );
}
