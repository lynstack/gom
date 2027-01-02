/**
 * What an app imports as `@lynstack/gom-react/breadcrumb`: Breadcrumb,
 * which runs in the browser, and its recipe, which a server can call too.
 * This module has no `"use client"`, which would put the recipe out of a
 * server's reach.
 */
export { Breadcrumb } from "./breadcrumb.tsx";
export type { BreadcrumbItem, BreadcrumbProps } from "./breadcrumb.tsx";
export { breadcrumbRecipe } from "@lynstack/gom-core/breadcrumb";
