import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

import { GROWS } from "#src/parts/grow-parts.ts";
import { SWITCH_LINE } from "#src/parts/switch-parts.ts";

/**
 * A part of an accordion, under the name Ark UI gives it where it has
 * one. `item` is one of its rows with what the row opens; `itemTrigger`
 * is the button, the whole row, which holds the `icon`, the `title`, the
 * `detail` and the arrow, `itemIndicator`; `itemContent` is what grows
 * and shrinks, and `body` in it has the padding. `switchRow` is the row
 * of an item that opens nothing: a switch, a `<label>` that holds the
 * `icon` and, in the classes of `switchRecipe`, the other parts of a
 * switch.
 */
type AccordionPart =
  | "root"
  | "item"
  | "itemTrigger"
  | "icon"
  | "title"
  | "detail"
  | "itemIndicator"
  | "itemContent"
  | "body"
  | "switchRow";

/** What stands around the rows: lines alone, or a card. */
type AccordionVariant = "plain" | "card";

/** What an item is for: anything, or what cannot be undone. */
type AccordionItemVariant = "neutral" | "destructive";

/** The options of the accordion recipe. */
interface AccordionRecipeProps {
  /**
   * What stands around the rows: `plain`, a line above and below each,
   * or `card`, a card that holds them all.
   *
   * @default "plain"
   */
  readonly variant?: AccordionVariant | undefined;
  /**
   * What the item is for: `destructive` marks what deletes, or cannot be
   * undone.
   *
   * @default "neutral"
   */
  readonly itemVariant?: AccordionItemVariant | undefined;
  /**
   * Whether the row has a detail, which takes the room that its title
   * leaves.
   *
   * @default false
   */
  readonly detailed?: boolean | undefined;
  /**
   * Classes added to a part, for what the recipe does not set: on
   * `root`, margin, width, grid placement.
   */
  readonly classNames?: SlotClasses<AccordionPart> | undefined;
}

/**
 * The class names of each part of an accordion. An item is a named group,
 * `group/accordion`, for its first and its last row alone: a plain
 * `group` would reach what an app puts in it, a switch or a checkbox,
 * which read the state of their own.
 */
const accordionRecipe: SlotRecipe<AccordionPart, AccordionRecipeProps> = sva({
  base: {
    body: "pb-4 text-sm",
    detail:
      "min-w-0 flex-1 truncate text-end font-normal text-muted-foreground",
    icon: "shrink-0 *:size-4",
    item: "group/accordion border-t border-border first:border-t-0",
    itemContent: GROWS,
    itemIndicator:
      "size-4 shrink-0 text-muted-foreground [transition:rotate_150ms_ease-out] data-[state=open]:rotate-180",
    itemTrigger:
      "flex min-h-11 w-full cursor-pointer items-center gap-3 py-3 text-start text-sm font-medium focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50",
    // The margin puts the icon level with the first line of the label.
    switchRow: `${SWITCH_LINE} min-h-11 py-2.5 *:data-[part=icon]:mt-1 *:data-[part=text]:flex-1`,
    title: "wrap-anywhere",
  },
  compoundVariants: [
    {
      classNames: { itemTrigger: "hover:bg-accent" },
      variants: { itemVariant: "neutral", variant: "card" },
    },
    {
      classNames: { itemTrigger: "hover:bg-destructive/10" },
      variants: { itemVariant: "destructive", variant: "card" },
    },
  ],
  defaultVariants: {
    detailed: false,
    itemVariant: "neutral",
    variant: "plain",
  },
  slots: [
    "root",
    "item",
    "itemTrigger",
    "icon",
    "title",
    "detail",
    "itemIndicator",
    "itemContent",
    "body",
    "switchRow",
  ],
  variants: {
    detailed: {
      false: { title: "min-w-0 flex-1" },
      true: { title: "max-w-2/3 shrink-0" },
    },
    itemVariant: {
      destructive: { icon: "text-destructive", title: "text-destructive" },
      neutral: { icon: "text-muted-foreground" },
    },
    variant: {
      card: {
        body: "px-4 pt-1",
        // The card cuts what stands past its corner: the ring of the
        // first and of the last row follows it, 1 px inside its edge.
        itemTrigger:
          "px-4 [transition:background-color_150ms] group-first/accordion:rounded-t-[15px] focus-visible:-outline-offset-2 group-last/accordion:data-[state=closed]:rounded-b-[15px]",
        root: "overflow-hidden rounded-2xl border border-border bg-card text-card-foreground",
        switchRow: "px-4 [transition:background-color_150ms] hover:bg-accent",
      },
      plain: {
        // In front of the line under it, which would cut its ring.
        itemTrigger:
          "relative rounded-sm underline-offset-4 hover:underline focus-visible:outline-offset-2",
        root: "border-y border-border",
      },
    },
  },
});

export { accordionRecipe };
export type {
  AccordionItemVariant,
  AccordionPart,
  AccordionRecipeProps,
  AccordionVariant,
};
