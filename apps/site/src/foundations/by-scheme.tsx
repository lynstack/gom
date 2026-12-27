import type { ReactNode } from "react";
import type { Scheme } from "@/theme/themes.ts";

/**
 * What differs with the color scheme of the page, which only the
 * browser knows: both are rendered, and the class of the document shows
 * the one of its scheme. The other takes no room and is read by no
 * screen reader.
 */
function ByScheme(props: {
  readonly children: Readonly<Record<Scheme, ReactNode>>;
}): ReactNode {
  return (
    <>
      <span className="dark:hidden">{props.children.light}</span>
      <span className="hidden dark:inline">{props.children.dark}</span>
    </>
  );
}

export { ByScheme };
