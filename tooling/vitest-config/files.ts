/**
 * The files that a test reads as text: a stylesheet, a theme, the sources
 * of a package. Each is named by its path from the root of the
 * repository, with forward slashes, so that a failure names a file as the
 * repository does.
 */
import { readFileSync, readdirSync } from "node:fs";
import type { Dirent } from "node:fs";
import path from "node:path";

// By the folder of this module, which a test on a page can read too: the
// page's own `URL` is not the one that names a file.
const root = path.join(import.meta.dirname, "../..");

/** The folders that hold nothing a package wrote. */
const SKIPPED = new Set(["dist", "node_modules"]);

/** The text of `file`, a path from the root of the repository. */
function readText(file: string): string {
  return readFileSync(path.join(root, file), "utf8");
}

/**
 * Every file under `folder`, a path from the root of the repository, at
 * any depth, by its own path from the root, in the order of the names.
 */
function filesUnder(folder: string): readonly string[] {
  return readdirSync(path.join(root, folder), { withFileTypes: true })
    .map((entry: Readonly<Dirent>): readonly [string, boolean] => [
      entry.name,
      entry.isDirectory(),
    ])
    .toSorted(
      (
        [one]: readonly [string, boolean],
        [other]: readonly [string, boolean],
      ) => one.localeCompare(other, "en"),
    )
    .flatMap(([name, isFolder]: readonly [string, boolean]) => {
      if (!isFolder) {
        return [`${folder}/${name}`];
      }
      return SKIPPED.has(name) ? [] : filesUnder(`${folder}/${name}`);
    });
}

export { filesUnder, readText };
