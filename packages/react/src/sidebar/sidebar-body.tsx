"use client";

import type { ReactNode } from "react";
import { sidebarRecipe } from "@lynstack/gom-core/sidebar";
import { use } from "react";

import { CollapseButton } from "./collapse-button.tsx";
import { OfSidebar } from "./sidebar-context.ts";
import type { SidebarPartProps } from "./sidebar-part-props.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/**
 * The `SidebarGroup`s of a Sidebar. It scrolls when they are taller than
 * the space the sidebar leaves them. The button that collapses the
 * sidebar stands right under it, and does not scroll.
 */
function SidebarBody(props: SidebarPartProps): ReactNode {
  const { collapsed, sheet } = use(OfSidebar);
  const classNames = sidebarRecipe({
    classNames: { body: props.className },
    collapsed,
    sheet,
  });
  return (
    <>
      <div
        {...dataAttributesOf(props)}
        className={classNames.body}
        data-part="body"
        id={props.id}
        ref={props.ref}
      >
        {props.children}
      </div>
      <CollapseButton />
    </>
  );
}

export { SidebarBody };
