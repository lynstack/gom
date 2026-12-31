/**
 * What your app imports as `@lynstack/gom-react/command-palette`:
 * CommandPalette, a client component, and its recipe, which a Server
 * Component can call too. This module has no `"use client"`, which would
 * make the recipe client-only.
 */
export { CommandPalette } from "./command-palette.tsx";
export type { CommandPaletteProps } from "./command-palette-props.ts";
export type {
  CommandPaletteItem,
  CommandPaletteItemAction,
  CommandPaletteItemBase,
  CommandPaletteItemGroup,
} from "./command-palette-item.ts";
export { commandPaletteRecipe } from "@lynstack/gom-core/command-palette";
