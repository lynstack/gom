import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {};

/** What draws each element of a page of `docs`: Next.js asks for it by this name. */
function useMDXComponents(): MDXComponents {
  return components;
}

export { useMDXComponents };
