import { IconSet } from "@/icons/icon-set.tsx";
import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";
import type { Theme } from "@/theme/themes.ts";
import { foundationTags } from "@/foundations/foundation-tags.tsx";

/**
 * What draws each tag of a page that is a picture of what the page
 * states: those of the foundations, and `<Icons>`, the icons of the
 * library, which are drawn from the table that the page of `slug` holds.
 */
function pictureTags(slug: string, theme: Theme): MDXComponents {
  function icons(): ReactNode {
    return <IconSet slug={slug} />;
  }
  return { ...foundationTags(theme), Icons: icons };
}

export { pictureTags };
