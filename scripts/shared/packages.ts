/**
 * A package of the workspace as npm gets it: its manifest, and the file
 * that `pnpm pack` writes of it.
 */
import { readFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";

import { isRecord } from "./json.ts";

/** The manifest of the package in `folder`, or nothing to read when it is no object. */
function manifestOf(folder: string): Readonly<Record<string, unknown>> {
  const manifest: unknown = JSON.parse(
    readFileSync(path.join(folder, "package.json"), "utf8"),
  );
  return isRecord(manifest) ? manifest : {};
}

/**
 * Packs the package in `folder` as it is built, without building it
 * again, into the folder `into`, which must hold nothing else, and
 * returns the file it wrote.
 *
 * @throws {Error} When the package packs nothing.
 */
function pack(folder: string, into: string): string {
  execFileSync(
    "pnpm",
    ["pack", "--pack-destination", into, "--config.ignore-scripts=true"],
    { cwd: folder, stdio: "ignore" },
  );
  const [tarball] = readdirSync(into);
  if (tarball === undefined) {
    throw new Error(`${folder} packed nothing.`);
  }
  return path.join(into, tarball);
}

export { manifestOf, pack };
