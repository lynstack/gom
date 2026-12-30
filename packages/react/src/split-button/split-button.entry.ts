/**
 * What your app imports as `@lynstack/gom-react/split-button`:
 * SplitButton, a client component, and its recipe, which a Server
 * Component can call too. This module has no `"use client"`, which would
 * make the recipe client-only.
 */
export { SplitButton } from "./split-button.tsx";
export type { SplitButtonProps } from "./split-button.tsx";
export { splitButtonRecipe } from "@lynstack/gom-core/split-button";
export type {
  SplitButtonSize,
  SplitButtonVariant,
} from "@lynstack/gom-core/split-button";
