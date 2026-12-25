/**
 * The modules that a test loads by their file, to check what each
 * exports: every recipe of a package, whichever module defines it. A list
 * written by hand would leave out the one that was added last.
 */
import path from "node:path";

const root = path.join(import.meta.dirname, "../..");

/** What a module exports, by name. */
type Exports = Readonly<Record<string, unknown>>;

/**
 * What the module at `file` exports, a path from the root of the
 * repository, as the run of the test loads it: the same module that a
 * test imports by name.
 */
async function moduleAt(file: string): Promise<Exports> {
  const loaded: unknown = await import(path.join(root, file));
  return typeof loaded === "object" && loaded !== null ? { ...loaded } : {};
}

/** What each module of `files` exports, in their order. */
async function modulesAt(
  files: readonly string[],
): Promise<readonly Exports[]> {
  const exported = await Promise.all(
    files.map(async (file: string) => {
      const one = await moduleAt(file);
      return one;
    }),
  );
  return exported;
}

export { modulesAt };
export type { Exports };
