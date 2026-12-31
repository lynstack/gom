import type {
  CommandPaletteItem,
  CommandPaletteItemGroup,
} from "./command-palette-item.ts";
import type { ReactNode, Ref } from "react";
import type { DataAttributes } from "#src/shared/data-attributes.ts";

/** The props of a CommandPalette: whether it is open, its text, and its items. */
interface CommandPaletteProps extends DataAttributes {
  /**
   * Whether the palette is open. The palette is controlled: it renders
   * what this says. Your app opens it, from a button and from a shortcut
   * that it listens for.
   */
  readonly open: boolean;
  /**
   * Called with `false` when the palette closes: when the user selects an
   * item, with the close button, with Escape or with a click on the
   * backdrop. Set `open` from it.
   */
  readonly onOpenChange: (open: boolean) => void;
  /**
   * What the palette is for: "Search or run a command". It is the
   * accessible name of the window, of the input and of the list, and it
   * is not shown.
   */
  readonly label: string;
  /**
   * The items, in the order they are shown while nothing is typed: each
   * an item, or a group of items under a heading.
   */
  readonly items: readonly (CommandPaletteItem | CommandPaletteItemGroup)[];
  /**
   * The text of the close button, at the end of the input: "Close". It is
   * shown, since a cross beside a search is read as clearing it.
   */
  readonly closeLabel: string;
  /**
   * The text in place of the list when it has no item: "No command
   * found". Screen readers announce it.
   */
  readonly emptyText: string;
  /**
   * What screen readers announce once the user stops typing, from the
   * number of items that match: `(count) => count + " results"`.
   */
  readonly resultsText: (count: number) => string;
  /** The text the input shows while it is empty: what to type. */
  readonly placeholder?: string | undefined;
  /**
   * Which items show for what the user typed. `contains` shows those that
   * have every word of it in their label or their keywords, whatever the
   * diacritics and the capitals, the best match first. `none` shows all
   * of `items`, in your order: your app finds them, on a server for
   * example, from `onQueryChange`.
   *
   * @default "contains"
   */
  readonly filter?: "contains" | "none" | undefined;
  /**
   * Called with the text as the user types it, and with `""` once it is
   * dropped, when the palette has closed.
   */
  readonly onQueryChange?: ((text: string) => void) | undefined;
  /**
   * The text shown while your app fetches items: "Searching…". While it
   * is set, a spinner shows, no item is active until the user moves to
   * one, and the text stands in place of the list when it has no item.
   * Screen readers announce it.
   */
  readonly loadingText?: string | undefined;
  /**
   * The last row of the window, under the list: your own content, such as
   * the keys of the list. It stays in place while the list scrolls.
   */
  readonly footer?: ReactNode | undefined;
  /**
   * Returns the element that receives focus when the palette closes. When
   * it is omitted or returns `null`, focus returns to the element that
   * had it when the palette opened.
   */
  readonly finalFocus?: (() => HTMLElement | null) | undefined;
  /** The `id` of the input. Generated with `useId` when omitted. */
  readonly id?: string | undefined;
  /** A ref to the input. It is `null` while the palette is closed. */
  readonly ref?: Ref<HTMLInputElement> | undefined;
}

export type { CommandPaletteProps };
