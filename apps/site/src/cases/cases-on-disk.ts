import { BINDING, casesFileOf } from "@scripts/shared/layout.ts";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import type { Dirent } from "node:fs";
import path from "node:path";

/** Where a case is: its component, `button`, and its name, `primary`. */
interface CaseAddress {
  readonly component: string;
  readonly name: string;
}

/**
 * The sources of the React binding, which hold each component's cases,
 * from where the site is built: written whole, so that the build of the
 * site sees which folder it reads, and no more.
 */
const SOURCES = path.join(process.cwd(), "../../packages/react/src");

/** The cases file of the component `component`, in the sources. */
function casesFileIn(component: string): string {
  return path.join(
    SOURCES,
    path.posix.relative(BINDING, casesFileOf(component)),
  );
}

/** The name of each case that the source of a cases file makes, with `caseOf` or with `exampleOf`. */
function namesIn(source: string): readonly string[] {
  return source
    .split(/(?:caseOf|exampleOf)\(\s*"/u)
    .slice(1)
    .map((rest: string) => rest.slice(0, rest.indexOf('"')));
}

/**
 * Each component that has cases, by its folder, in the order of their
 * names: a component is a folder of the binding that holds its
 * `<name>.cases.tsx`.
 */
function componentsWithCases(): readonly string[] {
  return readdirSync(SOURCES, { withFileTypes: true })
    .filter((entry: Readonly<Dirent>) => entry.isDirectory())
    .map((entry: Readonly<Dirent>) => entry.name)
    .filter((component: string) => existsSync(casesFileIn(component)))
    .toSorted((one: string, other: string) => one.localeCompare(other, "en"));
}

/**
 * Every case that the file of `component` names, as the file lists them,
 * and none for a component that has no such file. A cases file is a
 * module of the browser, which the server cannot read as a module, so it
 * is read as text: the page of a component's cases shows a case named
 * here that the browser does not know.
 */
function casesOf(component: string): readonly CaseAddress[] {
  return componentsWithCases().includes(component)
    ? namesIn(readFileSync(casesFileIn(component), "utf8")).map(
        (name: string) => ({ component, name }),
      )
    : [];
}

/** Every case of every component. */
function casesOnDisk(): readonly CaseAddress[] {
  return componentsWithCases().flatMap((component: string) =>
    casesOf(component),
  );
}

export { casesOf, casesOnDisk, componentsWithCases };
export type { CaseAddress };
