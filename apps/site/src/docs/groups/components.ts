import type { DocGroup, DocPage } from "@/docs/doc-page.ts";
import { COMPONENT_GROUPS } from "@/docs/groups/components.generated.ts";

/**
 * The page of every component, in the order of the groups that
 * `components-order.ts` gives them: what the first page of the site
 * shows of them all.
 */
const COMPONENT_PAGES: readonly DocPage[] = COMPONENT_GROUPS.flatMap(
  (group: DocGroup) => group.pages,
);

export { COMPONENT_PAGES };
