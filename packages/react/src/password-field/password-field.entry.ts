/**
 * What an app imports as `@lynstack/gom-react/password-field`: PasswordField,
 * which runs in the browser, and its recipe, which a server can call too.
 * This module has no `"use client"`, which would put the recipe out of a
 * server's reach.
 */
export { PasswordField } from "./password-field.tsx";
export type { PasswordFieldProps } from "./password-field.tsx";
export { passwordFieldRecipe } from "@lynstack/gom-core/password-field";
