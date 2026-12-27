/** A page of `docs`, compiled to what draws it. */
declare module "*.md" {
  import type { MDXContent } from "mdx/types";

  const Content: MDXContent;
  export default Content;
}
