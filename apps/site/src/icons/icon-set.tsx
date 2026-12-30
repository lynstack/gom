import type { ReactElement, ReactNode } from "react";
import { ICONS } from "@/icons/icons.generated.ts";

/** One icon of the set, 24 px, over the name of its module. */
function tileOf([name, Icon]: (typeof ICONS)[number]): ReactElement {
  return (
    <li
      className="flex min-w-0 flex-col items-center gap-2.5 rounded-xl border border-border bg-card px-2 pt-4 pb-3"
      key={name}
    >
      <Icon className="size-6" />
      <span className="max-w-full text-center font-mono text-xs wrap-anywhere text-muted-foreground">
        {name}
      </span>
    </li>
  );
}

/**
 * What the tag `<Icons>` of a page draws: every icon of the set, then
 * the table that the page holds of them, with the component, the path
 * and what each shows.
 */
function IconSet(props: { readonly children?: ReactNode }): ReactNode {
  return (
    <>
      <ul
        aria-label="Every icon"
        className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-2"
        data-icon-set=""
      >
        {ICONS.map((icon: (typeof ICONS)[number]) => tileOf(icon))}
      </ul>
      {props.children}
    </>
  );
}

export { IconSet };
