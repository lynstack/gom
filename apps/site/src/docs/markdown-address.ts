/**
 * The address at which the site serves the page of the docs `slug` as
 * plain Markdown: under no theme, and at the path of its file in `docs`.
 * Of a component it is the guide, which names the file of the spec.
 */
function markdownOf(slug: string): string {
  return `/docs/${slug}.md`;
}

export { markdownOf };
