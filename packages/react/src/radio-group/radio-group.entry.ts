/**
 * What an app imports as `@lynstack/gom-react/radio-group`: RadioGroup,
 * which runs in the browser, and its recipe, which a server can call
 * too. This module has no `"use client"`, which would put the recipe out
 * of a server's reach.
 */
export { RadioGroup } from "./radio-group.tsx";
export type { RadioGroupProps } from "./radio-group.tsx";
export type { RadioOption } from "./radio-option.ts";
export { radioGroupRecipe } from "@lynstack/gom-core/radio-group";
export type {
  RadioGroupOrientation,
  RadioGroupVariant,
} from "@lynstack/gom-core/radio-group";
