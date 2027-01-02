"use client";

import type { MouseEvent, ReactElement, ReactNode, Ref } from "react";
import { use, useEffect } from "react";
import { sidebarRecipe } from "@lynstack/gom-core/sidebar";

import { InSubmenu, OfSidebar } from "./sidebar-context.ts";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { NOT_DESCRIBED } from "./row-tooltip.tsx";
import { RowFrame } from "./row-frame.tsx";
import { RowInside } from "./row-inside.tsx";
import { asksTheBrowser } from "#src/shared/asks-the-browser.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { followBy } from "#src/shared/follow.ts";
import { warnInDevelopment } from "#src/shared/dev-warning.ts";

/** The props of a SidebarLink: the page it leads to, its name, its icon and its number. */
interface SidebarLinkProps extends DataAttributes {
  /** The address of the page. */
  readonly href: string;
  /** The name of the page. It is cut with an ellipsis where it does not fit. */
  readonly children: string;
  /**
   * The icon, 20 px whatever its own size. Collapsed, the sidebar shows
   * it alone, so each link needs one, except those in a
   * `SidebarSubmenu`, which show none. The sidebar warns in development
   * when it is missing.
   */
  readonly icon?: Readonly<ReactElement> | undefined;
  /**
   * Whether this is the page that is open. It is then exposed as
   * `aria-current="page"`.
   *
   * @default false
   */
  readonly current?: boolean | undefined;
  /**
   * How many things wait there, at the end of the row. Collapsed, a dot
   * stands for it, and the tooltip holds it. It is part of the accessible
   * name.
   */
  readonly count?: ReactNode | undefined;
  /**
   * Called with `href` in place of loading the page, for the router of
   * your app. A press with Ctrl, Cmd, Shift or Alt stays the browser's.
   */
  readonly onFollow?: ((href: string) => void) | undefined;
  /** Classes for layout only, on the link. */
  readonly className?: string | undefined;
  /** The `id` of the link. When omitted, it has none of yours. */
  readonly id?: string | undefined;
  /** A ref to the link, an `<a>`. */
  readonly ref?: Ref<HTMLAnchorElement> | undefined;
}

/** What a press on the link does: the browser follows it, unless the app shows the page itself. */
function pressOf(
  props: SidebarLinkProps,
  onFollowed: () => void,
): (event: MouseEvent) => void {
  const { href, onFollow } = props;
  const follow = followBy(href, onFollow);
  return (event: MouseEvent): void => {
    follow(event);
    if (!asksTheBrowser(event)) {
      onFollowed();
    }
  };
}

/** Warns whoever builds the app that the link named `name` has no icon, where it needs one. */
function useIconWarning(name: string, missing: boolean): void {
  useEffect(() => {
    if (missing) {
      warnInDevelopment(
        `Gốm: the SidebarLink "${name}" has no icon, so a collapsed Sidebar has nothing to show for it. Give it one, or put it in a SidebarSubmenu.`,
      );
    }
  }, [missing, name]);
}

/** A link to a page of your app, in a group, in a submenu or in the footer of a Sidebar. */
function SidebarLink(props: SidebarLinkProps): ReactNode {
  const { children, count, current = false, icon, id } = props;
  const { collapsed, onFollowed } = use(OfSidebar);
  const nested = use(InSubmenu);
  const classNames = sidebarRecipe({
    classNames: { item: props.className },
    collapsed,
    nested,
  });
  useIconWarning(children, icon === undefined && !nested);
  return (
    <RowFrame count={count} id={id} name={children}>
      <a
        {...dataAttributesOf(props)}
        aria-current={current ? "page" : undefined}
        {...NOT_DESCRIBED}
        className={classNames.item}
        data-part="item"
        href={props.href}
        id={id}
        onClick={pressOf(props, onFollowed)}
        ref={props.ref}
      >
        <RowInside
          classNames={classNames}
          count={count}
          icon={nested ? undefined : icon}
        >
          {children}
        </RowInside>
      </a>
    </RowFrame>
  );
}

export { SidebarLink };
export type { SidebarLinkProps };
