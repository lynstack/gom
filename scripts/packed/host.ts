/**
 * A host outside the workspace whose `node_modules` is flat, as npm lays
 * one out: the packages unpacked from what `pnpm pack` writes, beside what
 * they import.
 */
import { mkdirSync, symlinkSync } from "node:fs";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import path from "node:path";

import { manifestOf, pack } from "../shared/packages.ts";
import { isRecord } from "../shared/json.ts";

/** A package as packed: its name, and the file that `pnpm pack` wrote of it. */
interface Packed {
  readonly name: string;
  readonly tarball: string;
}

/** A package in the `node_modules` of a host: its name, and its folder there. */
interface Unpacked {
  readonly name: string;
  readonly folder: string;
}

/**
 * Packs the package in `folder` as it is built into the folder `into`,
 * which must hold nothing else.
 *
 * @throws {Error} When the package has no name, or packs nothing.
 */
function packInto(folder: string, into: string): Packed {
  const { name } = manifestOf(folder);
  if (typeof name !== "string") {
    throw new TypeError(`${folder} has no name.`);
  }
  return { name, tarball: pack(folder, into) };
}

/** Unpacks `packed` into the `node_modules` of `host`. */
function unpackInto(host: string, packed: Packed): Unpacked {
  const unpacked = path.join(host, "node_modules", packed.name);
  mkdirSync(unpacked, { recursive: true });
  execFileSync("tar", [
    "--extract",
    "--gzip",
    "--file",
    packed.tarball,
    "--directory",
    unpacked,
    "--strip-components=1",
  ]);
  return { folder: unpacked, name: packed.name };
}

/**
 * Links the installed package `name` into the `node_modules` of `host`, as
 * the package in the folder `from` resolves it: what the packed packages
 * import and an app installs beside them.
 */
function linkInto(host: string, name: string, from: string): void {
  const manifest = createRequire(path.join(from, "package.json")).resolve(
    `${name}/package.json`,
  );
  const link = path.join(host, "node_modules", name);
  mkdirSync(path.dirname(link), { recursive: true });
  symlinkSync(path.dirname(manifest), link);
}

/** The built module of each entry of the unpacked package, by its subpath, such as `./button`. */
function modulesOf(unpacked: Unpacked): readonly (readonly [string, string])[] {
  const { exports } = manifestOf(unpacked.folder);
  return Object.entries(isRecord(exports) ? exports : {}).flatMap(
    ([subpath, target]: readonly [string, unknown]) => {
      const file = isRecord(target) ? target["default"] : undefined;
      return typeof file === "string"
        ? [[subpath, path.join(unpacked.folder, file)] as const]
        : [];
    },
  );
}

export { linkInto, modulesOf, packInto, unpackInto };
export type { Packed, Unpacked };
