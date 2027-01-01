"use client";

import type { ReactElement, ReactNode, Ref } from "react";
import { sidebarRecipe } from "@lynstack/gom-core/sidebar";
import { use } from "react";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { OfSidebar } from "./sidebar-context.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The props of a SidebarHeader: the logo of your app, and its name. */
interface SidebarHeaderProps extends DataAttributes {
  /**
   * Your logo, 28 px at most. Collapsed, the sidebar shows it alone. Hide
   * it from screen readers with `aria-hidden`, as the icons of the
   * library are already.
   */
  readonly icon: Readonly<ReactElement>;
  /** The name of your app. */
  readonly children: ReactNode;
  /** Classes for layout only. */
  readonly className?: string | undefined;
  /** The `id` of the element. When omitted, it has none. */
  readonly id?: string | undefined;
  /** A ref to the element, a `<div>`. */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/** The top of a Sidebar: your logo and the name of your app. In the sheet it is left out, since the title stands there. */
function SidebarHeader(props: SidebarHeaderProps): ReactNode {
  const { collapsed, sheet } = use(OfSidebar);
  if (sheet) {
    return undefined;
  }
  const classNames = sidebarRecipe({
    classNames: { header: props.className },
    collapsed,
  });
  return (
    <div
      {...dataAttributesOf(props)}
      className={classNames.header}
      data-part="header"
      id={props.id}
      ref={props.ref}
    >
      <span className={classNames.headerIcon} data-part="header-icon">
        {props.icon}
      </span>
      <span className={classNames.headerText} data-part="header-text">
        {props.children}
      </span>
    </div>
  );
}

export { SidebarHeader };
export type { SidebarHeaderProps };
