/**
 * What an app imports as `@lynstack/gom-react/toggle-button`:
 * ToggleButton, which runs in the browser, and its recipe, which a
 * server can call too. This module has no `"use client"`, which would
 * put the recipe out of a server's reach.
 */
export { ToggleButton } from "./toggle-button.tsx";
export type {
  ToggleButtonBaseProps,
  ToggleButtonLabelProps,
  ToggleButtonProps,
} from "./toggle-button.tsx";
export { toggleButtonRecipe } from "@lynstack/gom-core/toggle-button";
export type { ToggleButtonSize } from "@lynstack/gom-core/toggle-button";
