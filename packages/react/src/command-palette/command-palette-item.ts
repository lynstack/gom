import type { ReactNode } from "react";

/** What every item of a CommandPalette has, whatever it does. */
interface CommandPaletteItemBase {
  /** What tells the item from the others. Unique within the palette, and not shown. */
  readonly value: string;
  /**
   * The item's label. It is text: what the user types is searched in it.
   * Start a command with its verb: "Invite a person".
   */
  readonly label: string;
  /**
   * Other words that find the item, which are not shown: a synonym, an
   * old name. An item found by its label is listed before one that a
   * keyword finds.
   */
  readonly keywords?: readonly string[] | undefined;
  /**
   * Quieter text after the label: the page that holds a heading, why a
   * command is disabled. Screen readers read it after the label. It is
   * not searched: repeat it in `keywords` for that.
   */
  readonly description?: string | undefined;
  /**
   * An icon before the label: your own `<svg>`, 16 px (`size-4`). It is
   * decorative: hide it from screen readers (`aria-hidden`).
   */
  readonly icon?: ReactNode | undefined;
  /**
   * The keys that do the same without the palette, each as it is printed
   * on the keyboard: `["⌘", "N"]`. They are shown at the end of the item,
   * except on a touch screen, and a screen reader does not read them.
   * Your app listens for them.
   */
  readonly shortcut?: readonly string[] | undefined;
  /**
   * The item cannot be selected. It cannot be clicked, and the arrow keys
   * skip it.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
}

/** What an item does when the user selects it: `onSelect`, `href`, or both. */
interface CommandPaletteItemAction {
  /**
   * Called when the user selects the item, with a click or Enter, once
   * the palette is closed and focus is back where it was: it can open a
   * dialog, or move focus. With an `href` too, it is called in place of
   * loading the address: pass your router's navigation.
   */
  readonly onSelect: () => void;
  /**
   * The address that the item leads to. The item is then a link, which a
   * click with Command or Control held opens in another tab.
   */
  readonly href: string;
}

/** An item that leads to an address, or that runs what your app says, or that does either by how it is pressed. */
type CommandPaletteItem = CommandPaletteItemBase &
  (
    | (Pick<CommandPaletteItemAction, "href"> & {
        readonly onSelect?: CommandPaletteItemAction["onSelect"] | undefined;
      })
    | (Pick<CommandPaletteItemAction, "onSelect"> & {
        readonly href?: CommandPaletteItemAction["href"] | undefined;
      })
  );

/** Items of a CommandPalette under a heading. */
interface CommandPaletteItemGroup {
  /** The heading, shown above the items. It is the group's accessible name. */
  readonly label: ReactNode;
  /** The items of the group, in the order they are shown while nothing is typed. */
  readonly items: readonly CommandPaletteItem[];
}

/** What `items` of a CommandPalette holds: an item, or a group of items under a heading. */
type CommandPaletteEntry = CommandPaletteItem | CommandPaletteItemGroup;

export type {
  CommandPaletteEntry,
  CommandPaletteItem,
  CommandPaletteItemAction,
  CommandPaletteItemBase,
  CommandPaletteItemGroup,
};
