/**
 * What an app imports as `@lynstack/gom-react/copy-button`: CopyButton,
 * which runs in the browser, and its recipe, which a server can call too.
 * This module has no `"use client"`, which would put the recipe out of a
 * server's reach.
 */
export { CopyButton } from "./copy-button.tsx";
export type { CopyButtonProps } from "./copy-button.tsx";
export { copyButtonRecipe } from "@lynstack/gom-core/copy-button";
export type { CopyButtonSize } from "@lynstack/gom-core/copy-button";
