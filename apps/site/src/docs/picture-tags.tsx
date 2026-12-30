import { IconSet } from "@/icons/icon-set.tsx";
import type { MDXComponents } from "mdx/types";
import type { Theme } from "@/theme/themes.ts";
import { foundationTags } from "@/foundations/foundation-tags.tsx";

/**
 * What draws each tag of a page that is a picture of what the page
 * states: those of the foundations, and `<Icons>`, the icons of the
 * library over their table.
 */
function pictureTags(theme: Theme): MDXComponents {
  return { ...foundationTags(theme), Icons: IconSet };
}

export { pictureTags };
