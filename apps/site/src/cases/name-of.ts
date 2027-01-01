import { pageOf } from "@/docs/docs.ts";
import { titleOf } from "@/docs/doc-source.ts";

/**
 * The name of the component `component`, `icon-button`, as its page of
 * the docs titles it, `IconButton`, or as its folder names it when it
 * has no page.
 */
function nameOf(component: string): string {
  const slug = `components/${component}`;
  return pageOf(slug) === undefined ? component : titleOf(slug);
}

export { nameOf };
