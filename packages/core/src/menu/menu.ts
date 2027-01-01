import {
  ITEM,
  ITEM_END,
  ITEM_FOCUSED,
  ITEM_GROUP_LABEL,
  PANEL,
} from "#src/parts/float-parts.ts";
import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

import { LAYER } from "#src/parts/layer.ts";

/**
 * A part of a menu, by the name Ark UI gives it. `positioner` places
 * `content`, the list; `itemGroupLabel` is the label of a group of
 * items; `item` is an action, an option, or the item that opens a
 * submenu, with `itemIndicator`, the check mark, at the end of the
 * selected option, `indicator`, an arrow, at the end of an item that
 * opens a submenu, and `shortcut`, the keys that do what the item does; `separator` is the line between two sets of items.
 */
type MenuPart =
  | "positioner"
  | "content"
  | "itemGroupLabel"
  | "item"
  | "itemIndicator"
  | "indicator"
  | "shortcut"
  | "separator";

/** The meaning of an item, shown by its color: `destructive` for an action that deletes. */
type MenuItemVariant = "neutral" | "destructive";

/** The options of the recipe of a menu. */
interface MenuRecipeProps {
  /**
   * The variant of `item`.
   *
   * @default "neutral"
   */
  readonly variant?: MenuItemVariant | undefined;
  /**
   * Classes added to a part, for the properties the recipe does not
   * set: on `content`, a width (`w-56`) between the minimum of 176 px
   * and the maximum of 320 px that the recipe sets.
   */
  readonly classNames?: SlotClasses<MenuPart> | undefined;
}

/**
 * The classes of each part of a menu, a list anchored to the button that
 * opened it. They are written for Ark UI's Menu: the list animates in
 * and out by its `data-state`, `open` or `closed`, and scales from
 * `--transform-origin`; it is never wider or taller than
 * `--available-width` and `--available-height` on its positioner. An
 * item is styled as active by `data-highlighted`, as disabled by
 * `data-disabled`, and as the item of an open submenu by
 * `data-state="open"`. The focus ring shows on the active item unless
 * the pointer is over it, because the ring is for keyboard focus, and
 * unless its submenu is open, where focus then is.
 */
const menuRecipe: SlotRecipe<MenuPart, MenuRecipeProps> = sva({
  base: {
    // 176 px wide at least and 320 px at most.
    content: `${PANEL} max-h-(--available-height) max-w-[min(20rem,var(--available-width))] min-w-44 overflow-y-auto overscroll-contain p-1 font-medium data-[state=closed]:animate-menu-out data-[state=open]:animate-menu-in`,
    indicator: ITEM_END,
    item: ITEM,
    itemGroupLabel: ITEM_GROUP_LABEL,
    itemIndicator: ITEM_END,
    positioner: LAYER,
    // From edge to edge of the list, over the room inside it.
    separator: "-mx-1 my-1 border-t border-border",
    // It takes the room that the label leaves, so that the check of an
    // item that has both stands right after it. 16 px from the label.
    shortcut: "flex shrink-0 grow justify-end ps-2 pointer-coarse:hidden",
  },
  defaultVariants: { variant: "neutral" },
  slots: [
    "positioner",
    "content",
    "itemGroupLabel",
    "item",
    "itemIndicator",
    "indicator",
    "shortcut",
    "separator",
  ],
  variants: {
    variant: {
      destructive: {
        item: "text-destructive data-highlighted:bg-destructive/10 data-[state=open]:bg-destructive/10",
      },
      neutral: {
        // The item that holds its menu of more open keeps the fill.
        item: `${ITEM_FOCUSED} data-[state=open]:bg-accent data-[state=open]:text-accent-foreground`,
      },
    },
  },
});

export { menuRecipe };
export type { MenuItemVariant, MenuPart, MenuRecipeProps };
