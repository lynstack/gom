/**
 * What an app imports as `@lynstack/gom-react/search-field`: SearchField,
 * which runs in the browser, and its recipe, which a server can call too.
 * This module has no `"use client"`, which would put the recipe out of a
 * server's reach.
 */
export { SearchField } from "./search-field.tsx";
export type { SearchFieldProps } from "./search-field.tsx";
export { searchFieldRecipe } from "@lynstack/gom-core/search-field";
export type { SearchFieldSize } from "@lynstack/gom-core/search-field";
