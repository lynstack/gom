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
 * Every case that the files of the binding name, in the order of the
 * components' names, then as each file lists them: a component is a
 * folder of the binding that holds its `<name>.cases.tsx`. A cases file
 * is a module of the browser, which the server cannot read as a module,
 * so it is read as text: the page of all cases shows a case named here
 * that the browser does not know.
 */
function casesOnDisk(): readonly CaseAddress[] {
  return readdirSync(SOURCES, { withFileTypes: true })
    .filter((entry: Readonly<Dirent>) => entry.isDirectory())
    .map((entry: Readonly<Dirent>) => entry.name)
    .filter((component: string) => existsSync(casesFileIn(component)))
    .toSorted((one: string, other: string) => one.localeCompare(other, "en"))
    .flatMap((component: string) => {
      const source = readFileSync(casesFileIn(component), "utf8");
      return namesIn(source).map((name: string) => ({ component, name }));
    });
}

export { casesOnDisk };
export type { CaseAddress };
