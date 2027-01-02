/**
 * What an app imports as `@lynstack/gom-react/number-field`: NumberField,
 * which runs in the browser, and its recipe, which a server can call too.
 * This module has no `"use client"`, which would put the recipe out of a
 * server's reach.
 */
export { NumberField } from "./number-field.tsx";
export type { NumberFieldProps } from "./number-field-props.ts";
export { numberFieldRecipe } from "@lynstack/gom-core/number-field";
export type {
  NumberFieldSize,
  NumberProblem,
} from "@lynstack/gom-core/number-field";
