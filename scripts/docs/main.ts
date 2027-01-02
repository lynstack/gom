/**
 * Checks the Markdown files of the repository:
 *
 * - every relative link, and every file that an agent guide imports with
 *   `@`, points at a file, a folder, or a heading that exists;
 * - no page of `docs` and no README names an agent guide or a workflow
 *   skill, but for the page that tells an app where to put its own;
 * - what a file holds of the sources, the code of an example, the props
 *   of a component, the list of the components and the entries of a
 *   package, is what the sources say;
 * - each prop that a rule ties to another is declared where the table of
 *   the props reads it;
 * - every example is a case, so that it is drawn and tested, and every
 *   page of `docs` is a page of the site;
 * - the page of a component holds the line of its import, its guide and
 *   its spec, each in a view of its own, the rules of its use, and, when
 *   its recipe has parts, an anatomy that lists each of them.
 *
 * Options:
 * - `--update`: writes each file's examples, props, imports and lists
 *   from the sources, instead of comparing them.
 */
import { parseArgs } from "node:util";

import {
  anatomiesWrong,
  examplesThatAreNoCase,
  pagesOffTheSite,
  pagesUnframed,
  shownThatAreNoExample,
} from "./pages.ts";
import { exists, read } from "../shared/files.ts";
import { brokenLinks } from "./links.ts";
import { guideMentions } from "./guides.ts";
import { markdownFiles } from "../shared/workspace.ts";
import { propsUntold } from "./declared.ts";
import { sourcedProblems } from "./sourced.ts";

const { values: options } = parseArgs({
  options: { update: { type: "boolean" } },
});

const markdown = new Map(
  markdownFiles().map((file: string) => [file, read(file)]),
);

const sourced = await Promise.all(
  [...markdown].map(async ([file, page]: readonly [string, string]) => {
    const found = await sourcedProblems(file, page, options.update === true);
    return found;
  }),
);

const problems = [
  ...brokenLinks({
    exists,
    markdown,
  }),
  ...guideMentions(markdown),
  ...examplesThatAreNoCase(),
  ...shownThatAreNoExample(markdown),
  ...pagesOffTheSite(markdown),
  ...pagesUnframed(markdown),
  ...anatomiesWrong(markdown),
  ...propsUntold(),
  ...sourced.flat(),
];

if (problems.length > 0) {
  throw new Error(
    `${problems.length} problem(s) in the Markdown files:\n${problems.join("\n")}`,
  );
}
