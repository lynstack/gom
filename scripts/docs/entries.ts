/**
 * The entries of a package, read from the `exports` of its manifest and
 * from the source of each module that one names.
 */
import { exists, read } from "../shared/files.ts";
import type { PackageEntry } from "./lists.ts";
import { isRecord } from "../shared/json.ts";
import { packageFolders } from "../shared/workspace.ts";
import { sourceFilesOf } from "../shared/layout.ts";
import { valuesOf } from "./components.ts";

/** The manifest of the package in the folder `folder` of `packages`. */
function manifestOf(folder: string): Readonly<Record<string, unknown>> {
  const manifest: unknown = JSON.parse(read(`packages/${folder}/package.json`));
  return isRecord(manifest) ? manifest : {};
}

/** The names that the module `built` of the package in `folder` exports as values, as its source writes them. */
function valuesBuiltAs(folder: string, built: string): readonly string[] {
  const source = sourceFilesOf(built)
    .map((file: string) => `packages/${folder}/${file}`)
    .find((file: string) => exists(file));
  return source === undefined ? [] : valuesOf(read(source));
}

/**
 * The entries of the package in `folder`, as its `exports` names them,
 * in their order: every subpath but its own manifest, which no app
 * imports.
 */
function entriesOf(folder: string): readonly PackageEntry[] {
  const { exports } = manifestOf(folder);
  return Object.entries(isRecord(exports) ? exports : {})
    .filter(
      ([subpath]: readonly [string, unknown]) => !subpath.endsWith(".json"),
    )
    .map(([subpath, target]: readonly [string, unknown]) => {
      const built = isRecord(target) ? target["default"] : undefined;
      return {
        subpath,
        values: typeof built === "string" ? valuesBuiltAs(folder, built) : [],
      };
    });
}

/** The entries of the package named `name`, `@lynstack/gom-core`, or nothing when the repository has no such package. */
function entriesOfPackage(name: string): readonly PackageEntry[] | undefined {
  const folder = packageFolders().find(
    (one: string) => manifestOf(one)["name"] === name,
  );
  return folder === undefined ? undefined : entriesOf(folder);
}

export { entriesOfPackage };
