/**
 * What the docs checker asks of the pages of `docs` beside their links:
 * every example is a case, so that it is drawn and tested, every page is
 * a page of the site, and the page of a component is framed and lists
 * the parts of its recipe. Each takes the Markdown files of the
 * repository, by their path from the root.
 */
import {
  BINDING,
  COMPONENT_PAGES,
  casesFileOf,
  recipeFileOf,
} from "../shared/layout.ts";
import { anatomyProblems, sectionsLacking, unframed } from "./components.ts";
import { filesOf, read, readIfThere } from "../shared/files.ts";
import { drawingOf } from "./cases.ts";

/** The modules of the site that name the pages of `docs` it draws. */
const SITE_PAGES = "apps/site/src/docs/groups";

/** An example of the binding, by its path from the sources: `button/examples/sizes.tsx`. */
const EXAMPLE = /^(?<component>[^/]+)\/examples\/(?<name>[^/]+)\.tsx$/u;

/** One line for each example that no case draws, under its own name, from its own file. */
function examplesThatAreNoCase(): readonly string[] {
  return filesOf(BINDING, ".tsx").flatMap((file: string) => {
    const found = EXAMPLE.exec(file);
    if (found === null) {
      return [];
    }
    const { component = "", name = "" } = found.groups ?? {};
    const cases = casesFileOf(component);
    const text = readIfThere(cases) ?? "";
    const drawn =
      drawingOf(component).includes(`"./examples/${name}.tsx"`) &&
      new RegExp(String.raw`(?:caseOf|exampleOf)\(\s*"${name}"`, "u").test(
        text,
      );
    return drawn
      ? []
      : [`${BINDING}/${file} is not the case ${name} of ${cases}.`];
  });
}

/**
 * One line for each example that a page of `docs` shows and that its
 * cases file does not make with `exampleOf`: a page of the docs is in
 * English, and so is what it shows.
 */
function shownThatAreNoExample(
  markdown: ReadonlyMap<string, string>,
): readonly string[] {
  const problems: string[] = [];
  for (const [file, page] of markdown) {
    const shown = file.startsWith("docs/")
      ? page.matchAll(
          /<(?:Example name|Anatomy of="[^"]+" example|Do example|Dont example)="(?<component>[^"/]+)\/(?<name>[^"]+)">/gu,
        )
      : [];
    for (const found of shown) {
      const { component = "", name = "" } = found.groups ?? {};
      const cases = casesFileOf(component);
      const text = readIfThere(cases) ?? "";
      if (!new RegExp(String.raw`exampleOf\(\s*"${name}"`, "u").test(text)) {
        problems.push(
          `${file} shows ${component}/${name}, which ${cases} does not make with exampleOf.`,
        );
      }
    }
  }
  return problems;
}

/** One line for each page of `docs` that no group of the site names. The index of `docs` is for a reader of the repository. */
function pagesOffTheSite(
  markdown: ReadonlyMap<string, string>,
): readonly string[] {
  const groups = filesOf(SITE_PAGES, ".ts")
    .map((file: string) => read(`${SITE_PAGES}/${file}`))
    .join("\n");
  return [...markdown.keys()]
    .filter(
      (file: string) => file.startsWith("docs/") && file !== "docs/README.md",
    )
    .filter((file: string) => {
      const slug = file.slice("docs/".length, -".md".length);
      return !groups.includes(`slug: "${slug}"`);
    })
    .map(
      (file: string) => `${file} is not a page of the site (${SITE_PAGES}).`,
    );
}

/** What the path of the page of a component starts with: a page of `docs/components` for each. */
const COMPONENT_PAGE = `${COMPONENT_PAGES}/`;

/** One line for each page of a component that lacks its import, a tag of its two views, or a section. */
function pagesUnframed(
  markdown: ReadonlyMap<string, string>,
): readonly string[] {
  return [...markdown]
    .filter(([file]: readonly [string, string]) =>
      file.startsWith(COMPONENT_PAGE),
    )
    .flatMap(([file, page]: readonly [string, string]) =>
      [
        ...unframed(page, file.slice(COMPONENT_PAGE.length, -".md".length)),
        ...sectionsLacking(page),
      ].map((lacked: string) => `${file} lacks ${lacked}.`),
    );
}

/** One line for each thing wrong with the anatomy of a component's page, beside the parts of its recipe. */
function anatomiesWrong(
  markdown: ReadonlyMap<string, string>,
): readonly string[] {
  return [...markdown]
    .filter(([file]: readonly [string, string]) =>
      file.startsWith(COMPONENT_PAGE),
    )
    .flatMap(([file, page]: readonly [string, string]) => {
      const name = file.slice(COMPONENT_PAGE.length, -".md".length);
      return anatomyProblems(
        page,
        name,
        readIfThere(recipeFileOf(name)) ?? "",
      ).map((problem: string) => `${file} ${problem}.`);
    });
}

export {
  anatomiesWrong,
  examplesThatAreNoCase,
  pagesOffTheSite,
  pagesUnframed,
  shownThatAreNoExample,
};
