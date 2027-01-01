/**
 * What your app imports as `@lynstack/gom-react/popover`: Popover, a
 * client component, and its recipe, which a Server Component can call
 * too. This module has no `"use client"`, which would make the recipe
 * client-only.
 */
export { Popover } from "./popover.tsx";
export type {
  PopoverBaseProps,
  PopoverOpenProps,
  PopoverProps,
} from "./popover-props.ts";
export { popoverRecipe } from "@lynstack/gom-core/popover";
export type { PopoverPadding, PopoverSize } from "@lynstack/gom-core/popover";
