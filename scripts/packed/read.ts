/**
 * What the Tailwind of a host reads of the packages it holds: the classes,
 * against those of the recipes that the packages export, and the files.
 */
import { Scanner } from "@tailwindcss/oxide";
import { compile } from "@tailwindcss/node";
import path from "node:path";
import { pathToFileURL } from "node:url";

import { classesByRecipe, filesOfProse, unreadClasses } from "./classes.ts";
import type { Unpacked } from "./host.ts";
import { isRecord } from "../shared/json.ts";
import { modulesOf } from "./host.ts";

/** What a host's stylesheet holds, with no file of its own for Tailwind to read. */
const HOST_STYLESHEET = `@import "tailwindcss" source(none);
@import "@lynstack/gom-react/styles.css";
@import "@lynstack/gom-react/themes/jade.css";
`;

/** The classes of every recipe that the unpacked package exports, by `package/entry: recipe`. */
async function recipesOf(
  unpacked: Unpacked,
): Promise<readonly (readonly [string, readonly string[]])[]> {
  const entries = await Promise.all(
    modulesOf(unpacked).map(
      async ([subpath, file]: readonly [string, string]) => {
        const module: unknown = await import(pathToFileURL(file).href);
        const recipes = classesByRecipe(isRecord(module) ? module : {});
        return [...recipes].map(
          ([recipe, classes]: readonly [string, readonly string[]]) =>
            [
              `${unpacked.name}${subpath.slice(1)}: ${recipe}`,
              classes,
            ] as const,
        );
      },
    ),
  );
  return entries.flat();
}

/** What the host's Tailwind reads through the `@source` of the stylesheets it imports. */
interface Read {
  readonly classes: readonly string[];
  readonly files: readonly string[];
}

/** The files that the host's Tailwind reads, and the classes it reads in them. */
async function readBy(host: string): Promise<Read> {
  const compiler = await compile(HOST_STYLESHEET, {
    base: host,
    from: path.join(host, "host.css"),
    onDependency: () => {
      // Nothing watches the host's files.
    },
  });
  const scanner = new Scanner({ sources: compiler.sources });
  return { classes: scanner.scan(), files: scanner.files };
}

/**
 * One line for each class of a recipe of `unpacked` that the Tailwind of
 * `host` did not read in the packages it holds, and for each file it
 * read there that is no built module.
 *
 * @throws {Error} When the packages export no recipe.
 */
async function readingProblems(
  host: string,
  unpacked: readonly Unpacked[],
): Promise<readonly string[]> {
  const exported = await Promise.all(
    unpacked.map(async (one: Unpacked) => {
      const recipes = await recipesOf(one);
      return recipes;
    }),
  );
  const recipes = new Map(exported.flat());
  if (recipes.size === 0) {
    throw new Error("The packed packages export no recipe to check.");
  }
  const read = await readBy(host);
  return [...unreadClasses(recipes, read.classes), ...filesOfProse(read.files)];
}

export { readingProblems };
