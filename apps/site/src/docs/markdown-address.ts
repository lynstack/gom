/**
 * The address at which the site serves the page of the docs `slug` as
 * the Markdown it is written in: under no theme, and at the path of its
 * file in `docs`, so that a link of one page to another, which is
 * written from file to file, leads from Markdown to Markdown.
 */
function markdownOf(slug: string): string {
  return `/docs/${slug}.md`;
}

export { markdownOf };
