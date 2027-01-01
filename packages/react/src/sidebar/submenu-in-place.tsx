"use client";

import type { ReactElement, ReactNode } from "react";
import { Collapsible } from "@ark-ui/react/collapsible";
import { use } from "react";

import { OfSidebar } from "./sidebar-context.ts";
import { SubmenuPages } from "./submenu-pages.tsx";

/** What a SubmenuInPlace takes: its row, the `SidebarLink`s, whether they are open, and the classes of what holds them. */
interface SubmenuInPlaceProps {
  readonly children: ReactNode;
  readonly classNames: {
    readonly itemBody: string;
    readonly itemContent: string;
    readonly list: string;
    readonly submenu: string;
  };
  /** The `id` of the pages, which the row points at. */
  readonly contentId: string;
  readonly open: boolean;
  readonly row: Readonly<ReactElement>;
}

/** The `SidebarLink`s, as a list beside a line. */
function pagesOf(
  props: SubmenuInPlaceProps,
  onFollowed: () => void,
): ReactNode {
  const { classNames } = props;
  return (
    <div className={classNames.itemBody} data-part="item-body">
      <SubmenuPages className={classNames.list} onFollowed={onFollowed}>
        {props.children}
      </SubmenuPages>
    </div>
  );
}

/** The row of a submenu, and its pages under it, which stay in the page while they are closed. */
function SubmenuInPlace(props: SubmenuInPlaceProps): ReactNode {
  const { classNames } = props;
  const { onFollowed } = use(OfSidebar);
  return (
    <Collapsible.Root
      className={classNames.submenu}
      data-part="submenu"
      ids={{ content: props.contentId }}
      open={props.open}
    >
      {props.row}
      <Collapsible.Content
        className={classNames.itemContent}
        data-part="item-content"
      >
        {pagesOf(props, onFollowed)}
      </Collapsible.Content>
    </Collapsible.Root>
  );
}

export { SubmenuInPlace };
