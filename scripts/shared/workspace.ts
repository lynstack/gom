import { existsSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

import type { Dirent } from "node:fs";

/** The root of the repository. */
const root = fileURLToPath(new URL("../../", import.meta.url));

/** The folder that holds the packages that are published. */
const packagesFolder = path.join(root, "packages");

/** The folder name of each package in `packages`, such as `core`. */
function packageFolders(): readonly string[] {
  return readdirSync(packagesFolder, { withFileTypes: true })
    .filter((entry: Readonly<Dirent>) => entry.isDirectory())
    .map((entry: Readonly<Dirent>) => entry.name);
}

/**
 * The Markdown files under `folder`, by their path from it: those that
 * git tracks and those it would track once added, but for one that is
 * gone from the disk and still in the index, as a changeset is once
 * `changeset version` has applied it.
 */
function markdownFiles(folder = root): readonly string[] {
  return execFileSync(
    "git",
    ["ls-files", "--cached", "--others", "--exclude-standard", "--", "*.md"],
    { cwd: folder, encoding: "utf8" },
  )
    .split("\n")
    .filter(
      (file: string) => file !== "" && existsSync(path.join(folder, file)),
    );
}

export { markdownFiles, packageFolders, packagesFolder, root };
