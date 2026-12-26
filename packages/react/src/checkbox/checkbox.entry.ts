/**
 * What an app imports as `@lynstack/gom-react/checkbox`: Checkbox and
 * CheckboxGroup, which run in the browser, and their recipes, which a
 * server can call too. This module has no `"use client"`, which would
 * put the recipes out of a server's reach.
 */
export { Checkbox } from "./checkbox.tsx";
export type { CheckboxProps } from "./checkbox.tsx";
export { CheckboxGroup } from "./checkbox-group.tsx";
export type { CheckboxGroupProps } from "./checkbox-group.tsx";
export type { CheckboxOption } from "./checkbox-option.ts";
export {
  checkboxGroupRecipe,
  checkboxRecipe,
} from "@lynstack/gom-core/checkbox";
