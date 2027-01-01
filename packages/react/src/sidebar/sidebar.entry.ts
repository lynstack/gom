/**
 * What an app imports as `@lynstack/gom-react/sidebar`: Sidebar and its
 * parts, which run in the browser, and their recipe, which a server can
 * call too. This module has no `"use client"`, which would put the recipe
 * out of a server's reach.
 */
export { Sidebar } from "./sidebar.tsx";
export type {
  SidebarBaseProps,
  SidebarCollapseProps,
  SidebarProps,
} from "./sidebar.tsx";
export { SidebarBody } from "./sidebar-body.tsx";
export { SidebarButton } from "./sidebar-button.tsx";
export type { SidebarButtonProps } from "./sidebar-button.tsx";
export { SidebarFooter } from "./sidebar-footer.tsx";
export { SidebarGroup } from "./sidebar-group.tsx";
export type { SidebarGroupProps } from "./sidebar-group.tsx";
export { SidebarHeader } from "./sidebar-header.tsx";
export type { SidebarHeaderProps } from "./sidebar-header.tsx";
export { SidebarLink } from "./sidebar-link.tsx";
export type { SidebarLinkProps } from "./sidebar-link.tsx";
export type { SidebarPartProps } from "./sidebar-part-props.ts";
export { SidebarSubmenu } from "./sidebar-submenu.tsx";
export type {
  SidebarSubmenuBaseProps,
  SidebarSubmenuOpenProps,
  SidebarSubmenuProps,
} from "./sidebar-submenu.tsx";
export { sidebarRecipe } from "@lynstack/gom-core/sidebar";
