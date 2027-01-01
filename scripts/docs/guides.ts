import path from "node:path";

import { proseLines } from "./markdown.ts";

/** The files that hold the instructions of a project for coding agents. */
const guideFiles: readonly string[] = ["AGENTS.md", "CLAUDE.md"];

/**
 * The page that tells an app what to write in such a file of its own. It
 * alone may name them: it means those of the app, and not the guides here.
 */
const PAGE_FOR_APPS = "docs/start/coding-agents.md";

/**
 * The names that only an agent guide uses: the guides themselves, and the
 * workflow skills that an agent follows here. The skill that a package
 * ships is a part of the package, which the docs describe, so `SKILL.md`
 * is not one of them.
 */
const guideNames: readonly string[] = [
  ...guideFiles,
  "plan-change",
  "prove-tests",
  "find-cause",
  "finish-change",
  "setup-workflow-profile",
];

/** The names that the Markdown file `file` must not hold. */
function namesBannedIn(file: string): readonly string[] {
  return file === PAGE_FOR_APPS
    ? guideNames.filter((name: string) => !guideFiles.includes(name))
    : guideNames;
}

/**
 * Whether the Markdown file `file`, a path from the root, is read by
 * people too: a page of `docs`, or a README.
 */
function isForPeople(file: string): boolean {
  return file.startsWith("docs/") || path.posix.basename(file) === "README.md";
}

/**
 * One line for each place where a file that people read names an agent
 * guide or a workflow skill. References go one way, from the guides to the
 * docs, so that the docs stay true for a reader who has no agent.
 */
function guideMentions(
  markdown: ReadonlyMap<string, string>,
): readonly string[] {
  return [...markdown]
    .filter(([file]: readonly [string, string]) => isForPeople(file))
    .flatMap(([file, text]: readonly [string, string]) =>
      proseLines(text).flatMap(([line, prose]: readonly [number, string]) =>
        namesBannedIn(file)
          .filter((name: string) => prose.includes(name))
          .map(
            (name: string) =>
              `${file}:${line}: names ${name}. A fact that people need goes in docs, and the guide links to it.`,
          ),
      ),
    );
}

export { guideMentions };
