/**
 * What an agent in an app finds in the packed package of the components:
 * the skill, and each page of the docs that the skill names.
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

/** Where the package holds its skill, and the folder that the skill says the pages are in. */
const SKILL = "skills/gom/SKILL.md";
const DOCS = "dist/docs";

/** An entry of the catalog, whose page is named for it, or a page that the skill names whole, such as `guides/forms.md`. */
const NAMED =
  /^- `(?<entry>[a-z-]+)` \([^)]*\): (?!No component and no page)|`(?<page>[a-z-]+\/[a-z-]+\.md)`/gmu;

/** Each page that the text of the skill names, once, by its path from the folder of the docs. */
function pagesNamed(skill: string): readonly string[] {
  return [
    ...new Set(
      [...skill.matchAll(NAMED)].map(
        (found: {
          readonly groups?: Readonly<Record<string, string>> | undefined;
        }) => {
          const { entry, page = "" } = found.groups ?? {};
          return entry === undefined ? page : `components/${entry}.md`;
        },
      ),
    ),
  ];
}

/** One line for each page that the skill of the package in `folder` names and that the package does not hold, and one when it holds no skill, or a skill that names no page. */
function skillProblems(folder: string): readonly string[] {
  const file = path.join(folder, SKILL);
  if (!existsSync(file)) {
    return [`The package holds no ${SKILL}.`];
  }
  const pages = pagesNamed(readFileSync(file, "utf8"));
  return pages.length === 0
    ? [`${SKILL} names no page.`]
    : pages
        .filter((page: string) => !existsSync(path.join(folder, DOCS, page)))
        .map(
          (page: string) =>
            `${SKILL} names ${page}, which is not in ${DOCS} of the package.`,
        );
}

export { pagesNamed, skillProblems };
