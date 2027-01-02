import type { ReactElement, ReactNode } from "react";
import { fileIcon, searchIcon } from "@/chrome/icons.tsx";
import { Kbd } from "@lynstack/gom-react/kbd";
import { commandPaletteRecipe } from "@lynstack/gom-react/command-palette";

/** The classes of a command palette's parts, as its recipe gives them. */
type Parts = ReturnType<typeof commandPaletteRecipe>;

/** An item of a command palette that stands still: its label as `[before, typed, after]`, and what else it shows. */
interface ItemWords {
  readonly description?: string;
  readonly label: readonly [string, string, string];
  readonly shortcut?: string;
}

/** The words of a command palette that stands still: what is typed in it, and what that finds. */
interface PaletteWords {
  readonly footer?: string;
  readonly heading?: string;
  readonly items: readonly ItemWords[];
  /** What the input holds, or nothing while it shows its placeholder. */
  readonly typed: string;
}

/** The words of the palette that the anatomy draws: each part is among them, but the line of an empty list. */
const PROJECT: PaletteWords = {
  footer: "Enter to run",
  heading: "Project",
  items: [
    { label: ["Create a ", "project", ""], shortcut: "N" },
    {
      description: "Only the owner can",
      label: ["Delete the ", "project", ""],
    },
  ],
  typed: "project",
};

/** What the input shows while nothing is typed. */
const PLACEHOLDER = (
  <span className="text-muted-foreground">Type a command</span>
);

/** The row at the top: the sign of a search, the input, and the button that closes. */
function controlOf(parts: Parts, typed: string): ReactElement {
  return (
    <div className={parts.control} data-part="control">
      <span className={parts.icon} data-part="icon">
        {searchIcon()}
      </span>
      <span className={`${parts.input} truncate`} data-part="input">
        {typed === "" ? PLACEHOLDER : typed}
      </span>
      <span className={parts.closeTrigger} data-part="close-trigger">
        Close
      </span>
    </div>
  );
}

/** The label of an item, with what is typed marked in it. */
function labelOf(parts: Parts, label: ItemWords["label"]): ReactElement {
  const [before, typed, after] = label;
  return (
    <span className={parts.itemText} data-part="item-text">
      {before}
      {typed !== "" && (
        <mark className={parts.itemMatch} data-part="item-match">
          {typed}
        </mark>
      )}
      {after}
    </span>
  );
}

/** One item: its icon, its label, its description and its keys. The first one is active. */
function itemOf(parts: Parts, item: ItemWords, active: boolean): ReactElement {
  return (
    <div
      className={parts.item}
      data-highlighted={active ? "" : undefined}
      data-part="item"
      key={item.label.join("")}
    >
      <span className={parts.itemIcon} data-part="item-icon">
        {fileIcon()}
      </span>
      <span className={parts.itemContent} data-part="item-content">
        {labelOf(parts, item.label)}
        {item.description !== undefined && (
          <span className={parts.itemDescription} data-part="item-description">
            {item.description}
          </span>
        )}
      </span>
      {item.shortcut !== undefined && (
        <span
          className={`${parts.itemShortcut} pointer-coarse:flex!`}
          data-part="item-shortcut"
        >
          <Kbd>{item.shortcut}</Kbd>
        </span>
      )}
    </div>
  );
}

/** What scrolls: the items, under their heading when they have one. */
function bodyOf(parts: Parts, words: PaletteWords): ReactElement {
  const items = words.items.map((item: ItemWords, at: number) =>
    itemOf(parts, item, at === 0),
  );
  return (
    <div className={parts.body} data-part="body">
      {words.heading === undefined ? (
        items
      ) : (
        <div className={parts.itemGroup} data-part="item-group">
          <div className={parts.itemGroupLabel} data-part="item-group-label">
            {words.heading}
          </div>
          {items}
        </div>
      )}
    </div>
  );
}

/** The window: its input, its list and its last row. */
function windowOf(parts: Parts, words: PaletteWords): ReactElement {
  return (
    <div className={parts.content} data-part="content">
      <div className={parts.root} data-part="root">
        {controlOf(parts, words.typed)}
        {bodyOf(parts, words)}
        {words.footer !== undefined && (
          <div className={parts.footer} data-part="footer">
            {words.footer}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * A command palette standing still: each part wears the classes of the
 * recipe and carries its name, in the place it has when a palette is open.
 * A real one covers the page, and stands lower in it; this one stays in
 * its frame, as tall as `frame` says, and answers nothing. With no words it is the one the
 * anatomy draws.
 */
function SpecimenCommandPalette(props: {
  readonly frame?: string;
  readonly words?: PaletteWords;
}): ReactNode {
  const { frame = "h-80", words = PROJECT } = props;
  const parts = commandPaletteRecipe();
  return (
    <div
      className={`relative w-full max-w-xl overflow-hidden rounded-xl [transform:translateZ(0)] ${frame}`}
      inert
    >
      <div className={parts.backdrop} data-part="backdrop" />
      <div className={`${parts.positioner} pt-4!`} data-part="positioner">
        {windowOf(parts, words)}
      </div>
    </div>
  );
}

export { SpecimenCommandPalette };
export type { PaletteWords };
