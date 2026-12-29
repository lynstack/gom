/**
 * Writes what the release workflow publishes for a tag into a new folder:
 * the tarball of each package; `packages.txt`, with a line
 * `<name>@<version> <tarball>` for each, in the order to publish them; and
 * `notes.md`, the notes of the GitHub release, from the changelogs. Fails
 * unless every package is at the version of the tag. The packages must be
 * built first: it packs them as they are.
 *
 * Arguments: the tag, such as `v0.1.0`, and the folder.
 */
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import { parseArgs } from "node:util";
import path from "node:path";

import { manifestOf, pack } from "../shared/packages.ts";
import { packageFolders, packagesFolder } from "../shared/workspace.ts";
import { releaseNotes, releasedVersion } from "./notes.ts";
import type { ReleasedPackage } from "./notes.ts";

const {
  positionals: [tag, destination],
} = parseArgs({ allowPositionals: true });

if (tag === undefined || destination === undefined) {
  throw new Error("Pass the tag and the folder: v0.1.0 ./release.");
}

/** The core, which each binding depends on, so it is published first. */
const CORE = "core";

/** The field `key` of `manifest`, which a package to publish must have. */
function stringField(
  manifest: Readonly<Record<string, unknown>>,
  key: string,
  folder: string,
): string {
  const { [key]: value } = manifest;
  if (typeof value !== "string") {
    throw new TypeError(`packages/${folder}/package.json has no ${key}.`);
  }
  return value;
}

/** The package in `folder` of `packages`, as the tagged commit holds it. */
function readPackage(folder: string): ReleasedPackage {
  const manifest = manifestOf(path.join(packagesFolder, folder));
  return {
    changelog: readFileSync(
      path.join(packagesFolder, folder, "CHANGELOG.md"),
      "utf8",
    ),
    folder,
    name: stringField(manifest, "name", folder),
    version: stringField(manifest, "version", folder),
  };
}

/** Packs a package into `folder` and returns its line of `packages.txt`. */
function packInto(released: ReleasedPackage, folder: string): string {
  // Each package is packed alone, then moved: `pack` returns the one file
  // of the folder it packs into.
  const alone = mkdtempSync(path.join(os.tmpdir(), "gom-release-"));
  try {
    const tarball = pack(path.join(packagesFolder, released.folder), alone);
    renameSync(tarball, path.join(folder, path.basename(tarball)));
    return `${released.name}@${released.version} ${path.basename(tarball)}\n`;
  } finally {
    rmSync(alone, { force: true, recursive: true });
  }
}

const folders = [
  CORE,
  ...packageFolders().filter((folder: string) => folder !== CORE),
];
const packages = folders.map((folder: string) => readPackage(folder));
const notes = releaseNotes(releasedVersion(tag, packages), packages);

const output = path.resolve(destination);
mkdirSync(output);
const lines = packages.map((released: ReleasedPackage) =>
  packInto(released, output),
);
writeFileSync(path.join(output, "packages.txt"), lines.join(""));
writeFileSync(path.join(output, "notes.md"), notes);
