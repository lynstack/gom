"use client";

import type { ReactElement, ReactNode } from "react";
import { Combobox as Ark } from "@ark-ui/react/combobox";
import type { Block } from "./command-match.ts";
import type { CommandPaletteItem } from "./command-palette-item.ts";
import { PaletteItem } from "./palette-item.tsx";
import type { PaletteView } from "./palette-view.ts";
import { Spinner } from "#src/spinner/spinner.tsx";
import { listId } from "./palette-view.ts";
import { sharedOut } from "#src/shared/list-in-panel.ts";

function itemsOf(view: PaletteView, block: Block): readonly ReactElement[] {
  return block.options.map((item: CommandPaletteItem) => (
    <PaletteItem item={item} key={item.value} view={view} />
  ));
}

/**
 * A block of the list: a group of items under its heading, which Ark UI
 * names the group by, or one item alone. A block is told from another by
 * its first item, since no two items have one value.
 */
function blockOf(view: PaletteView, block: Block): ReactNode {
  const { classNames } = view;
  if (block.heading === undefined) {
    return itemsOf(view, block);
  }
  return (
    <Ark.ItemGroup
      className={classNames.itemGroup}
      key={`group:${block.options[0]?.value ?? ""}`}
    >
      <Ark.ItemGroupLabel className={classNames.itemGroupLabel}>
        {block.heading}
      </Ark.ItemGroupLabel>
      {itemsOf(view, block)}
    </Ark.ItemGroup>
  );
}

/** The line that stands in the body while the list has no item: what is awaited, or that nothing was found. */
function emptyOf({ classNames, props, state }: PaletteView): ReactNode {
  return (
    state.items.length === 0 && (
      <div className={classNames.empty} data-part="empty">
        {state.loading && <Spinner />}
        {state.loading ? props.loadingText : props.emptyText}
      </div>
    )
  );
}

/**
 * What a PaletteList takes: what the palette is drawn from, and what Ark
 * UI hands its panel, its own attributes, its handlers and its ref.
 */
type PaletteListProps = Readonly<Record<string, unknown>> & {
  readonly view: PaletteView;
};

/** What scrolls in a command palette: the list, with the role that Ark UI gives the panel, and the line that stands for an empty one beside it. */
function PaletteList(props: PaletteListProps): ReactNode {
  const { view, ...given } = props;
  return (
    <div {...sharedOut(given, false)} data-part="body">
      <div
        {...sharedOut(given, true)}
        aria-label={view.props.label}
        aria-labelledby={undefined}
        data-part="list"
        id={listId(view.id)}
      >
        {view.state.blocks.map((block: Block): ReactNode =>
          blockOf(view, block),
        )}
      </div>
      {emptyOf(view)}
    </div>
  );
}

export { PaletteList };
