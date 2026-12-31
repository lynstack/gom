import { BACKDROP, WINDOW } from "#src/parts/dialog-parts.ts";
import {
  ITEM_FOCUSED,
  ITEM_MATCH,
  ITEM_STATES,
} from "#src/parts/float-parts.ts";
import { LOOKS, PRESSABLE, SIZES, WORDS } from "#src/parts/button-parts.ts";
import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { LAYER } from "#src/parts/layer.ts";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a command palette, by the name Ark UI gives it in its Dialog
 * or its Combobox, where it has one. `backdrop` dims the page;
 * `positioner` covers the viewport and places `content`, the window, near
 * its top. `root` is the column in it: `control` is the row of the
 * `input`, after its `icon` and before `closeTrigger`, the close button.
 * `body` scrolls, and holds the list: `itemGroup` is a group of items
 * under `itemGroupLabel`, its heading; `item` is a command, with
 * `itemIcon`, `itemContent`, which holds `itemText`, its label, and
 * `itemDescription`, and `itemShortcut`, its keys, at the end. `itemMatch`
 * is what was typed, marked in the label. `empty` is the line that stands
 * in the body when it has no item, and `footer` the last row of the
 * window.
 */
type CommandPalettePart =
  | "backdrop"
  | "positioner"
  | "content"
  | "root"
  | "control"
  | "icon"
  | "input"
  | "closeTrigger"
  | "body"
  | "itemGroup"
  | "itemGroupLabel"
  | "item"
  | "itemIcon"
  | "itemContent"
  | "itemText"
  | "itemMatch"
  | "itemDescription"
  | "itemShortcut"
  | "empty"
  | "footer";

/** The options of the recipe of a command palette. */
interface CommandPaletteRecipeProps {
  /** Classes added to a part, for the properties the recipe does not set. */
  readonly classNames?: SlotClasses<CommandPalettePart> | undefined;
}

/** The recipe of a command palette, by its parts and its options. */
type CommandPaletteRecipe = SlotRecipe<
  CommandPalettePart,
  CommandPaletteRecipeProps
>;

/**
 * The classes of each part of a command palette: the window of a dialog,
 * 640 px wide at most, which stands near the top of the viewport, so that
 * its input stays where it is while the list under it grows and shrinks.
 * They are written for Ark UI's Dialog and Combobox: the backdrop and the
 * window animate by `data-state`, and an item is styled as active by
 * `data-highlighted` and as disabled by `data-disabled`.
 */
const commandPaletteRecipe: CommandPaletteRecipe = sva({
  base: {
    backdrop: BACKDROP,
    // 384 px of list at most. A screen keyboard covers the lower half of
    // a phone and tells the page nothing of it, so there the list ends
    // above it.
    body: "max-h-96 min-h-0 flex-auto overflow-y-auto overscroll-contain p-2 pointer-coarse:max-h-[min(24rem,38dvh)]",
    closeTrigger: `${PRESSABLE} ${SIZES.sm} ${LOOKS.ghost} ${WORDS} shrink-0`,
    content: `${WINDOW} max-w-160 overflow-hidden`,
    control:
      "flex shrink-0 items-center gap-3 border-b border-border ps-5 pe-2.5",
    empty:
      "flex min-h-30 items-center justify-center gap-2.5 p-6 text-center wrap-anywhere text-muted-foreground",
    footer:
      "flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border px-5 py-2.5 text-xs/5 text-muted-foreground",
    icon: "size-4 shrink-0 text-muted-foreground",
    // 16 px, under which Safari on a phone zooms into it, on a line of 28
    // px, which holds the upper mark of Ễ.
    input:
      "min-w-0 flex-auto bg-transparent py-3.5 text-base/7 outline-none placeholder:text-muted-foreground",
    // Its corner is the window's less the room between them.
    item: `${ITEM_STATES} ${ITEM_FOCUSED} min-h-10 gap-3 rounded-xl px-3 py-2 font-medium pointer-coarse:min-h-11`,
    // The description follows the label, and goes under it where the line
    // has no room.
    itemContent:
      "flex min-w-0 flex-auto flex-wrap items-baseline gap-x-2.5 wrap-anywhere",
    itemDescription: "text-xs/4.5 font-normal text-muted-foreground",
    itemGroup: "not-first:mt-1",
    itemGroupLabel:
      "px-3 pt-2 pb-1 text-xs/4.5 font-medium text-muted-foreground",
    itemIcon: "flex shrink-0 text-muted-foreground",
    itemMatch: ITEM_MATCH,
    itemShortcut: "flex shrink-0 pointer-coarse:hidden",
    positioner: `fixed inset-0 ${LAYER} flex items-start justify-center px-4 pt-4 pb-4 sm:pt-[12vh]`,
    root: "flex min-h-0 flex-auto flex-col",
  },
  slots: [
    "backdrop",
    "positioner",
    "content",
    "root",
    "control",
    "icon",
    "input",
    "closeTrigger",
    "body",
    "itemGroup",
    "itemGroupLabel",
    "item",
    "itemIcon",
    "itemContent",
    "itemText",
    "itemMatch",
    "itemDescription",
    "itemShortcut",
    "empty",
    "footer",
  ],
  variants: {},
});

export { commandPaletteRecipe };
export type { CommandPalettePart, CommandPaletteRecipeProps };
