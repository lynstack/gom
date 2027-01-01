"use client";

import type { ReactNode, Ref } from "react";
import { use, useId } from "react";
import { sidebarRecipe } from "@lynstack/gom-core/sidebar";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { OfSidebar } from "./sidebar-context.ts";
import { SidebarList } from "./sidebar-list.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The props of a SidebarGroup: its name, and its rows. */
interface SidebarGroupProps extends DataAttributes {
  /**
   * The name of the group, over its rows. Collapsed, a line stands in its
   * place. Leave it out for the first group, whose pages need none.
   */
  readonly label?: string | undefined;
  /** The `SidebarLink`s, `SidebarSubmenu`s and `SidebarButton`s of the group. */
  readonly children: ReactNode;
  /** Classes for layout only. */
  readonly className?: string | undefined;
  /** The `id` of the element. When omitted, it has none. */
  readonly id?: string | undefined;
  /** A ref to the element, a `<div>`. */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/** Some rows of a Sidebar that belong together, as a list, under their name or under none. */
function SidebarGroup(props: SidebarGroupProps): ReactNode {
  const { label } = props;
  const { collapsed } = use(OfSidebar);
  const name = useId();
  const classNames = sidebarRecipe({
    classNames: { itemGroup: props.className },
    collapsed,
  });
  return (
    <div
      {...dataAttributesOf(props)}
      className={classNames.itemGroup}
      data-part="item-group"
      id={props.id}
      ref={props.ref}
    >
      {label !== undefined && (
        <>
          <span
            className={classNames.itemGroupLabel}
            data-part="item-group-label"
            id={name}
          >
            {label}
          </span>
          <span
            aria-hidden="true"
            className={classNames.separator}
            data-part="separator"
          />
        </>
      )}
      <SidebarList
        className={classNames.list}
        namedBy={label === undefined ? undefined : name}
      >
        {props.children}
      </SidebarList>
    </div>
  );
}

export { SidebarGroup };
export type { SidebarGroupProps };
