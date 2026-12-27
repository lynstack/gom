import path from "node:path";

import { anchorsIn, linksIn } from "./markdown.ts";
import type { Link } from "./markdown.ts";

/** What the link check reads of a repository. */
interface Repository {
  /** Whether the file or folder at `file`, a path from the root, exists. */
  readonly exists: (file: string) => boolean;
  /** The text of each Markdown file, by its path from the root. */
  readonly markdown: ReadonlyMap<string, string>;
}

const external = /^[a-z][a-z0-9+.-]*:/iu;

/**
 * The path from the root that the link `target` of the Markdown file
 * `from` points at, without its heading.
 */
function fileOf(from: string, target: string): string {
  const [file = ""] = target.split("#");
  return file === "" ? from : path.posix.join(path.posix.dirname(from), file);
}

/**
 * Whether the link `target` names a heading that the Markdown file `file`
 * does not have. A heading of a file that is not Markdown is not checked.
 */
function lacksHeading(
  repository: Repository,
  file: string,
  target: string,
): boolean {
  const [, anchor = ""] = target.split("#");
  const text = repository.markdown.get(file);
  return anchor !== "" && text !== undefined && !anchorsIn(text).has(anchor);
}

/**
 * What is wrong with `link` of the Markdown file `from`, or `undefined`
 * when it points at a file, a folder, or a heading that exists. A link to
 * another site is not followed.
 */
function problemOf(
  repository: Repository,
  from: string,
  link: Link,
): string | undefined {
  if (external.test(link.target)) {
    return undefined;
  }
  const where = `${from}:${link.line}: ${link.target}`;
  const target = fileOf(from, link.target);
  if (target.startsWith("..")) {
    return `${where} points out of the repository.`;
  }
  if (!repository.exists(target)) {
    return `${where} points at ${target}, which does not exist.`;
  }
  return lacksHeading(repository, target, link.target)
    ? `${where} points at a heading that ${target} does not have.`
    : undefined;
}

/**
 * One line for each link of the repository's Markdown files that points
 * at a file, a folder, or a heading that does not exist.
 */
function brokenLinks(repository: Repository): readonly string[] {
  return [...repository.markdown].flatMap(
    ([from, text]: readonly [string, string]) =>
      linksIn(text).flatMap((link: Link) => {
        const problem = problemOf(repository, from, link);
        return problem === undefined ? [] : [problem];
      }),
  );
}

export { brokenLinks };
export type { Repository };
