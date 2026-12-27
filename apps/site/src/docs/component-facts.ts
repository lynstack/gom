import {
  BINDING,
  COMPONENT_PAGES,
  CORE,
  componentFileOf,
  entryFilesOf,
  pageFileOf,
  recipeFileOf,
} from "@scripts/shared/layout.ts";
import { existsSync, readFileSync } from "node:fs";
import { REPOSITORY } from "@/site/site.ts";
import path from "node:path";

/** Where a file of the repository is read by a person, on its main branch. */
const ON_THE_WEB = `${REPOSITORY}/blob/main`;

/**
 * The folders that hold what a component is made of, from where the
 * site is built: the sources of the binding and of the core, and the
 * pages of the components. Each is written whole, so that the build of
 * the site sees which folders it reads, and no more.
 */
const BINDING_FOLDER = path.join(process.cwd(), "../../packages/react/src");
const CORE_FOLDER = path.join(process.cwd(), "../../packages/core/src");
const PAGES_FOLDER = path.join(process.cwd(), "../../docs/components");

/** One thing to know of a component at a glance: what it is, and the answer. */
interface Fact {
  readonly name: string;
  readonly says: string;
}

/** A file of the repository that a reader of a page may want: its name on the page, and where it is read. */
interface Source {
  readonly href: string;
  readonly name: string;
}

/** What the page of a component says of it under its lead. */
interface Facts {
  readonly facts: readonly Fact[];
  readonly sources: readonly Source[];
}

/** Where the module of the binding at `file` is, a path from the root of the repository. */
function inBinding(file: string): string {
  return path.join(BINDING_FOLDER, path.posix.relative(BINDING, file));
}

/** Where the page at `file` is, a path from the root of the repository. */
function inPages(file: string): string {
  return path.join(PAGES_FOLDER, path.posix.relative(COMPONENT_PAGES, file));
}

/** The text of the file at `at`, or nothing when there is none. */
function textAt(at: string): string | undefined {
  return existsSync(at) ? readFileSync(at, "utf8") : undefined;
}

/** The module that hands on the component `name`: its entry, or its own file when it has none. */
function entryOf(name: string): string | undefined {
  return entryFilesOf(name).find((file: string) => existsSync(inBinding(file)));
}

/**
 * The modules of the binding that the module at `file` takes from, each
 * by its path from the root: those of its own folder, written from it,
 * and those of another, written from the sources as `#src/…`.
 */
function takenBy(file: string): readonly string[] {
  const source = textAt(inBinding(file)) ?? "";
  const beside = source.match(/(?<=from "\.\/)[\w./-]+\.tsx?(?=")/gu) ?? [];
  const apart = source.match(/(?<=from "#src\/)[\w./-]+\.tsx?(?=")/gu) ?? [];
  return [
    ...beside.map((taken: string) =>
      path.posix.join(path.posix.dirname(file), taken),
    ),
    ...apart.map((taken: string) => `${BINDING}/${taken}`),
  ];
}

/**
 * The source of every module that the component `name` is made of: its
 * entry, and each module of the binding that one of them takes from.
 */
function modulesOf(name: string): readonly string[] {
  const seen = new Set<string>();
  const entry = entryOf(name);
  let next = entry === undefined ? [] : [entry];
  while (next.length > 0) {
    for (const file of next) {
      seen.add(file);
    }
    next = [...seen]
      .flatMap((file: string) => takenBy(file))
      .filter((file: string) => !seen.has(file));
  }
  return [...seen].map((file: string) => textAt(inBinding(file)) ?? "");
}

/**
 * How the page of the component `name` says an app writes it, the first
 * word under its heading "Form": with props, or from parts. An entry may
 * hand on several components that each take props, as a checkbox and its
 * group, so the page says it, not the count of what the entry hands on.
 */
function formOf(name: string): string {
  const page = textAt(inPages(pageFileOf(name))) ?? "";
  const said = /^### Form\n+\[?(?<form>Parts|Props)\b/mu.exec(page);
  return said?.groups?.["form"] ?? "Props";
}

/** The file at `file`, a path from the root, as a source of the page, under `name`, when the repository holds it at `at`. */
function sourceOf(name: string, file: string, at: string): readonly Source[] {
  return existsSync(at) ? [{ href: `${ON_THE_WEB}/${file}`, name }] : [];
}

/**
 * What the page of the component `name` says of it under its lead: what
 * it is built on, whether an app passes it props or builds it from parts,
 * and where its source and its recipe are read.
 */
function factsOf(name: string): Facts {
  const component = componentFileOf(name);
  const recipe = recipeFileOf(name);
  const onArk = modulesOf(name).some((source: string) =>
    source.includes("@ark-ui/react/"),
  );
  return {
    facts: [
      {
        name: "Built on",
        says: onArk ? "Ark UI" : "The browser’s own element",
      },
      {
        name: "Written with",
        says: formOf(name),
      },
    ],
    sources: [
      ...sourceOf("Source", component, inBinding(component)),
      ...sourceOf(
        "Recipe",
        recipe,
        path.join(CORE_FOLDER, path.posix.relative(CORE, recipe)),
      ),
    ],
  };
}

export { factsOf };
export type { Fact, Facts, Source };
