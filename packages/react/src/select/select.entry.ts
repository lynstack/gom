/**
 * What your app imports as `@lynstack/gom-react/select`: Select, a client
 * component, and its recipe, which a Server Component can call too. This
 * module has no `"use client"`, which would make the recipe client-only.
 */
export { Select } from "./select.tsx";
export type { SelectProps } from "./select.tsx";
export type { SelectOption, SelectOptionGroup } from "./select-option.ts";
export { selectRecipe } from "@lynstack/gom-core/select";
export type { SelectSize } from "@lynstack/gom-core/select";
