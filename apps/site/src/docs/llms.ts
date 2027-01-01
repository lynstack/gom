import { AREAS, pagesOf } from "@/docs/docs.ts";
import type { DocArea, DocGroup, DocPage } from "@/docs/doc-page.ts";
import { SITE_NAME, SITE_SAYS, urlOf } from "@/site/site.ts";
import { leadOf, sourceOf, titleOf } from "@/docs/doc-source.ts";
import { listUnder } from "@scripts/docs/excerpts.ts";
import { markdownOf } from "@/docs/markdown-address.ts";

/** One page, as the list names it: a link to its Markdown, then what it says first. */
function lineOf(page: DocPage): string {
  return `- [${titleOf(page.slug)}](${urlOf(markdownOf(page.slug))}): ${leadOf(page.slug)}`;
}

/** The pages of `group`, under its heading. */
function sectionOf(heading: string, pages: readonly DocPage[]): string {
  return [
    `## ${heading}`,
    "",
    ...pages.map((page: DocPage) => lineOf(page)),
  ].join("\n");
}

/**
 * The sections of the part `area`: one for each of its groups, or one
 * for the whole part where its groups only sort it, as those of the
 * components do.
 */
function sectionsOf(area: DocArea): readonly string[] {
  return area.name === "Docs" || area.apart
    ? area.groups.map((group: DocGroup) => sectionOf(group.name, group.pages))
    : [sectionOf(area.name, pagesOf(area))];
}

/** The rules for code that uses the library, as the page for coding agents lists them. */
function rulesSaid(): string {
  return listUnder(sourceOf("start/coding-agents"), "## The rules") ?? "";
}

/**
 * The pages of the docs as a coding agent reads them, in the form of
 * llms.txt (https://llmstxt.org): what Gốm is, the rules for code that uses
 * it, then each page under the
 * heading of its part, as a link to the Markdown that the site serves of
 * it, with what the page says first.
 */
function llmsText(): string {
  return [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_SAYS}`,
    "",
    "An app that has installed `@lynstack/gom-react` has these docs, of the version it runs, in `node_modules/@lynstack/gom-react/skills/gom/SKILL.md` and the folder that it names. Read those first.",
    "",
    "These are the rules for code that uses it.",
    "",
    rulesSaid(),
    "",
    "Each link below is a page of the docs as plain Markdown, and its links lead to Markdown too. That of a component is its guide, for who uses it, and ends with a link to its spec, for who changes it.",
    "",
    AREAS.flatMap((area: DocArea) => sectionsOf(area)).join("\n\n"),
    "",
  ].join("\n");
}

export { llmsText };
