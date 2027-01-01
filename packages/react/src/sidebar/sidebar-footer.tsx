"use client";

import type { ReactNode } from "react";
import { sidebarRecipe } from "@lynstack/gom-core/sidebar";
import { use } from "react";

import { OfSidebar } from "./sidebar-context.ts";
import type { SidebarPartProps } from "./sidebar-part-props.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The bottom of a Sidebar, which never scrolls: a `SidebarLink` to the help, a `SidebarButton` for the account. */
function SidebarFooter(props: SidebarPartProps): ReactNode {
  const { sheet } = use(OfSidebar);
  const classNames = sidebarRecipe({
    classNames: { footer: props.className },
    sheet,
  });
  return (
    <div
      {...dataAttributesOf(props)}
      className={classNames.footer}
      data-part="footer"
      id={props.id}
      ref={props.ref}
    >
      {props.children}
    </div>
  );
}

export { SidebarFooter };
