import { existsSync, readFileSync, readdirSync } from "node:fs";
import type { Dirent } from "node:fs";
import path from "node:path";

import { root } from "./workspace.ts";

/** Whether the repository holds a file or a folder at `file`, a path from the root. */
function exists(file: string): boolean {
  return existsSync(path.join(root, file));
}

/** The text of the file at `file`, a path from the root. */
function read(file: string): string {
  return readFileSync(path.join(root, file), "utf8");
}

/** The text of the file at `file`, a path from the root, or nothing when there is none. */
function readIfThere(file: string): string | undefined {
  return exists(file) ? read(file) : undefined;
}

/**
 * The files of the folder `folder`, a path from the root, at any depth,
 * that end with `end`, each by its path from the folder with forward
 * slashes, in the order of the alphabet: none when the folder is missing.
 */
function filesOf(folder: string, end: string): readonly string[] {
  return exists(folder)
    ? readdirSync(path.join(root, folder), {
        encoding: "utf8",
        recursive: true,
      })
        .map((file: string) => file.split(path.sep).join("/"))
        .filter((file: string) => file.endsWith(end))
        .toSorted((one: string, other: string) =>
          one.localeCompare(other, "en"),
        )
    : [];
}

/** The folders that the folder `folder` holds, a path from the root, by name, in the order of the alphabet. */
function foldersOf(folder: string): readonly string[] {
  return readdirSync(path.join(root, folder), { withFileTypes: true })
    .filter((entry: Readonly<Dirent>) => entry.isDirectory())
    .map((entry: Readonly<Dirent>) => entry.name)
    .toSorted((one: string, other: string) => one.localeCompare(other, "en"));
}

export { exists, filesOf, foldersOf, read, readIfThere };
