/**
 * What an app imports as `@lynstack/gom-react/text-field`: TextField, which runs
 * in the browser, and its recipe, which a server can call too. This
 * module has no `"use client"`, which would put the recipe out of a
 * server's reach.
 */
export { TextField } from "./text-field.tsx";
export type { TextFieldProps, TextFieldType } from "./text-field.tsx";
export { textFieldRecipe } from "@lynstack/gom-core/text-field";
export type { TextFieldSize } from "@lynstack/gom-core/text-field";
