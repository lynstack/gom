import Architecture from "@docs/architecture.md";
import Conventions from "@docs/conventions.md";
import Development from "@docs/development.md";
import type { DocGroup } from "@/docs/doc-page.ts";
import Releasing from "@docs/releasing.md";

/** The pages of the docs under "Contributing", in their order. */
const CONTRIBUTING: DocGroup = {
  name: "Contributing",
  pages: [
    { Content: Architecture, slug: "architecture" },
    { Content: Conventions, slug: "conventions" },
    { Content: Development, slug: "development" },
    { Content: Releasing, slug: "releasing" },
  ],
};

export { CONTRIBUTING };
