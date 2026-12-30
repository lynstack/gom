/**
 * What an app imports as `@lynstack/gom-react/pagination`: Pagination,
 * whose controls run in the browser, and its recipe, which a server can
 * call too. This module has no `"use client"`, which would put the recipe
 * out of a server's reach.
 */
export { Pagination } from "./pagination.tsx";
export type { PaginationProps } from "./pagination.tsx";
export { paginationRecipe } from "@lynstack/gom-core/pagination";
export type { PaginationSize } from "@lynstack/gom-core/pagination";
