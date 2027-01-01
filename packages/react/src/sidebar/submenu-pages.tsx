"use client";

import { InSubmenu, OfSidebar } from "./sidebar-context.ts";
import type { ReactNode } from "react";
import { SidebarList } from "./sidebar-list.tsx";
import { useMemo } from "react";

/** What a SubmenuPages takes: the links, the class of their list, and what one that is followed does. */
interface SubmenuPagesProps {
  readonly children: ReactNode;
  readonly className: string;
  readonly onFollowed: () => void;
}

/**
 * The pages of a submenu, as a list: under their row, or in a popover.
 * Either way they have their words, whatever the width of the sidebar.
 */
function SubmenuPages(props: SubmenuPagesProps): ReactNode {
  const { onFollowed } = props;
  const said = useMemo(
    () => ({
      collapse: undefined,
      collapsed: false,
      onFollowed,
      sheet: false,
    }),
    [onFollowed],
  );
  return (
    <OfSidebar value={said}>
      <InSubmenu value>
        <SidebarList className={props.className}>{props.children}</SidebarList>
      </InSubmenu>
    </OfSidebar>
  );
}

export { SubmenuPages };
