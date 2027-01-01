/**
 * Checks the packages as an app installs them: packed, then put into two
 * hosts outside the workspace. In each, the host's stylesheet imports
 * Tailwind, the React package's stylesheet and a theme, and Tailwind must
 * read every class of every recipe in the built files that the packages'
 * stylesheets name with `@source`.
 *
 * - The first host has a flat `node_modules`, as npm lays one out: the
 *   packages unpacked beside what they import. The package of the
 *   components must hold its skill there, and each page that it names.
 * - The second installs the tarballs with pnpm, which links each package
 *   into a folder of its own, where it finds only what its manifest
 *   names. Its TypeScript then checks a module that imports three
 *   components by their subpaths (`installed.ts`).
 *
 * So it fails for a package that packs without its stylesheet, its themes
 * or its built files, without its skill or a page that the skill names,
 * for an `@source` or an `@import` that only resolves
 * inside this workspace, for a dependency that a manifest leaves out, and
 * for a declaration that an app cannot resolve. The packages must be
 * built first. The second host is installed from pnpm's store where it
 * holds everything, and from the registry where it does not.
 */
import { mkdtempSync, realpathSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";

import type { Packed, Unpacked } from "./host.ts";
import { installInto, typeProblems } from "./installed.ts";
import { linkInto, packInto, unpackInto } from "./host.ts";
import { packageFolders, packagesFolder } from "../shared/workspace.ts";
import { readingProblems } from "./read.ts";
import { skillProblems } from "./skill.ts";

/**
 * What the packed packages import and an app installs beside them, each
 * with the folder of the package here that depends on it.
 */
const BESIDE = [
  ["tailwindcss", path.join(packagesFolder, "core")],
  ["@lynstack/class-recipe", path.join(packagesFolder, "core")],
  ["react", path.join(packagesFolder, "react")],
  ["@ark-ui/react", path.join(packagesFolder, "react")],
  ["@tanstack/react-virtual", path.join(packagesFolder, "react")],
] as const;

/** The package that an app installs, and that holds the skill. */
const BINDING = "@lynstack/gom-react";

/** What fails in a host whose `node_modules` is flat. */
async function flatProblems(
  host: string,
  packed: readonly Packed[],
): Promise<readonly string[]> {
  for (const [name, from] of BESIDE) {
    linkInto(host, name, from);
  }
  const unpacked = packed.map((one: Packed) => unpackInto(host, one));
  const unread = await readingProblems(host, unpacked);
  const agents = unpacked
    .filter((one: Unpacked) => one.name === BINDING)
    .flatMap((one: Unpacked) => skillProblems(one.folder));
  return [...unread, ...agents];
}

/** What fails in a host that installs the tarballs with pnpm. */
async function installedProblems(
  host: string,
  packed: readonly Packed[],
): Promise<readonly string[]> {
  const unread = await readingProblems(host, installInto(host, packed));
  const types = typeProblems(host);
  return types === undefined
    ? unread
    : [...unread, `An app's TypeScript does not compile:\n${types}`];
}

/** Each problem of each host, under the host's name. */
async function problemsIn(into: string): Promise<readonly string[]> {
  const packed = packageFolders().map((name: string) =>
    packInto(path.join(packagesFolder, name), path.join(into, "packed", name)),
  );
  const flat = await flatProblems(path.join(into, "flat"), packed);
  const installed = await installedProblems(
    path.join(into, "installed"),
    packed,
  );
  return [
    ...flat.map((problem: string) => `flat: ${problem}`),
    ...installed.map((problem: string) => `installed with pnpm: ${problem}`),
  ];
}

// Under its real path, which is what Tailwind is given for a file it reads.
const temporary = mkdtempSync(path.join(os.tmpdir(), "gom-packed-"));
const folder = realpathSync(temporary);
let problems: readonly string[] = [];
try {
  problems = await problemsIn(folder);
} finally {
  rmSync(folder, { force: true, recursive: true });
}
if (problems.length > 0) {
  throw new Error(
    `An app that installs the packed packages meets ${problems.length} problem(s):\n${problems.join("\n")}`,
  );
}
