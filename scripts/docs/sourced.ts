import path from "node:path";
import { writeFileSync } from "node:fs";

import { holdsSources, written } from "./generated.ts";
import { formattedAs } from "../shared/format.ts";
import { root } from "../shared/workspace.ts";
import { sourcesFor } from "./sources.ts";

/**
 * Compares what the Markdown file `file`, whose text is `page`, holds of
 * the sources with what they say, or writes it there when `update` is
 * set. It gives one line for each source that the file names and that is
 * missing, and one when it differs from them. A file that holds nothing
 * of the sources is left alone.
 */
async function sourcedProblems(
  file: string,
  page: string,
  update: boolean,
): Promise<readonly string[]> {
  if (!holdsSources(page)) {
    return [];
  }
  const { problems: missing, text } = written(page, sourcesFor(file));
  // Prettier lays out a table, as it does when it checks the page.
  const formatted = await formattedAs(file, text);
  const differs = formatted !== page;
  if (differs && update) {
    writeFileSync(path.join(root, file), formatted);
  }
  return [
    ...missing.map((problem: string) => `${file}: ${problem}.`),
    ...(differs && !update
      ? [
          `${file}: what it holds of the sources, an example, props, an import or a list, is not what they say. Run pnpm docs:check --update.`,
        ]
      : []),
  ];
}

export { sourcedProblems };
