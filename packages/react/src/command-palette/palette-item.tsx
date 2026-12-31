"use client";

import { Combobox as Ark, useComboboxContext } from "@ark-ui/react/combobox";
import type { ReactElement, ReactNode } from "react";
import type { CommandPaletteItem } from "./command-palette-item.ts";
import { MatchedText } from "#src/shared/matched-text.tsx";
import type { PaletteView } from "./palette-view.ts";
import { pressOf } from "./choose.ts";
import { shortcutKeys } from "#src/shared/named-keys.tsx";

/** What a PaletteItem takes: the item, and what the palette is drawn from. */
interface PaletteItemProps {
  readonly item: CommandPaletteItem;
  readonly view: PaletteView;
}

/** The label of an item, with what the user typed marked in it, and its description. */
function wordsOf({ item, view }: PaletteItemProps): ReactNode {
  const { classNames, state } = view;
  const label = (
    <MatchedText
      className={classNames.itemMatch}
      query={state.query}
      text={item.label}
    />
  );
  return (
    <span className={classNames.itemContent} data-part="item-content">
      <Ark.ItemText className={classNames.itemText}>{label}</Ark.ItemText>
      {Boolean(item.description) && (
        <span
          className={classNames.itemDescription}
          data-part="item-description"
        >
          {item.description}
        </span>
      )}
    </span>
  );
}

/** What an item shows: its icon, its words, and its keys at the end. */
function shownOf(props: PaletteItemProps): ReactNode {
  const { item, view } = props;
  const { classNames } = view;
  return (
    <>
      {Boolean(item.icon) && (
        <span className={classNames.itemIcon} data-part="item-icon">
          {item.icon}
        </span>
      )}
      {wordsOf(props)}
      {item.shortcut !== undefined && (
        <span
          aria-hidden="true"
          className={classNames.itemShortcut}
          data-part="item-shortcut"
        >
          {shortcutKeys(item.shortcut)}
        </span>
      )}
    </>
  );
}

/** The element of an item: a link where it has an address and can be selected. */
function elementOf(props: PaletteItemProps): ReactElement {
  const { disabled = false, href } = props.item;
  return href === undefined || disabled ? (
    <div>{shownOf(props)}</div>
  ) : (
    <a href={href}>{shownOf(props)}</a>
  );
}

/**
 * One item of a command palette. The active one is the one that a screen
 * reader is told is selected, as in a list that an input searches: no
 * command stays selected, as an option of a combobox does. It stays
 * active when the pointer leaves it, so that Enter always has one.
 */
function PaletteItem(props: PaletteItemProps): ReactNode {
  const { item, view } = props;
  const { disabled = false, value } = item;
  const { highlightedValue } = useComboboxContext();
  return (
    <Ark.Item
      aria-selected={highlightedValue === value}
      asChild
      className={view.classNames.item}
      item={{ disabled, value }}
      onClick={disabled ? undefined : pressOf(item, view.props)}
      persistFocus
    >
      {elementOf(props)}
    </Ark.Item>
  );
}

export { PaletteItem };
