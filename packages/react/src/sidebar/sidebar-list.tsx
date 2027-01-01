"use client";

import { InList } from "./sidebar-context.ts";
import type { ReactNode } from "react";

/** What a SidebarList takes: its rows, and the `id` of what names them. */
interface SidebarListProps {
  readonly children: ReactNode;
  readonly className: string;
  readonly namedBy?: string | undefined;
}

/** A list of rows, each an item of it. */
function SidebarList(props: SidebarListProps): ReactNode {
  return (
    <ul
      aria-labelledby={props.namedBy}
      className={props.className}
      data-part="list"
    >
      <InList value>{props.children}</InList>
    </ul>
  );
}

export { SidebarList };
