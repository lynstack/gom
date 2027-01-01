/**
 * What a page of the docs hands on, as text, to what names it elsewhere:
 * a list of the pages, a search, and the skill of a package.
 */
import { proseLines } from "./markdown.ts";

/**
 * `markdown` as plain words on one line: a link as its words, code and
 * emphasis without their marks, and no tag but one that is code, such
 * as `<html>`.
 */
function plainOf(markdown: string): string {
  return markdown
    .replaceAll(/\[(?<words>[^\]]*)\]\([^)]*\)/gu, "$<words>")
    .replaceAll(
      /`(?<code>[^`]*)`|<[^>]+>|\*|(?<![\p{L}\p{N}])_|_(?![\p{L}\p{N}])/gu,
      (_mark: string, code: string | undefined) => code ?? "",
    )
    .replaceAll(/\s+/gu, " ")
    .trim();
}

/** What starts a block of a page that is no paragraph: a heading, a quote, a tag, a list, a table or code. */
const NO_PARAGRAPH = /^(?:[#><|`-]|\d+\.)/u;

/**
 * What the page `markdown` says first: the first paragraph under its
 * title, as plain words on one line.
 */
function leadIn(markdown: string): string {
  const lead = markdown
    .split(/\n{2,}/u)
    .slice(1)
    .find((block: string) => !NO_PARAGRAPH.test(block));
  return plainOf(lead ?? "");
}

/**
 * The first list of the section of `markdown` under the heading
 * `heading`, `## The rules`, as it is written, or nothing when the page
 * has no such section or the section no list.
 */
function listUnder(markdown: string, heading: string): string | undefined {
  const lines = proseLines(markdown).map(([, line]) => line);
  const [, section = ""] = `\n${lines.join("\n")}\n`.split(`\n${heading}\n`);
  const [words = ""] = section.split(/^#/mu);
  return words
    .split(/\n{2,}/u)
    .find((block: string) => block.trimStart().startsWith("- "))
    ?.trim();
}

export { leadIn, listUnder, plainOf };
