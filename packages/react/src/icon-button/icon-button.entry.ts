/**
 * What an app imports as `@lynstack/gom-react/icon-button`: IconButton,
 * which runs in the browser, and its recipe, which a server can call
 * too. This module has no `"use client"`, which would put the recipe out
 * of a server's reach.
 */
export { IconButton } from "./icon-button.tsx";
export type { IconButtonProps } from "./icon-button.tsx";
export { iconButtonRecipe } from "@lynstack/gom-core/icon-button";
export type {
  IconButtonSize,
  IconButtonVariant,
} from "@lynstack/gom-core/icon-button";
