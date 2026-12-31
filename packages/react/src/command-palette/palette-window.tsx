"use client";

import { Combobox as Ark, createListCollection } from "@ark-ui/react/combobox";
import { UNSAID, useResultsSaid } from "#src/shared/results-said.ts";
import type { CommandPaletteItem } from "./command-palette-item.ts";
import { PaletteControl } from "./palette-control.tsx";
import { PaletteList } from "./palette-list.tsx";
import type { PaletteState } from "./palette-state.ts";
import type { PaletteView } from "./palette-view.ts";
import type { ReactNode } from "react";
import { showItem } from "./palette-scroll.ts";
import { useMemo } from "react";
import { usePaletteState } from "./palette-state.ts";

/** An item as Ark UI holds it: its value, its label, and whether it can be selected. */
interface Held {
  readonly disabled: boolean;
  readonly label: string;
  readonly value: string;
}

/** What Ark UI's Combobox is given of the items. */
function useCollection(
  items: readonly CommandPaletteItem[],
): ReturnType<typeof createListCollection<Held>> {
  return useMemo(
    () =>
      createListCollection<Held>({
        items: items.map((item: CommandPaletteItem) => ({
          disabled: item.disabled === true,
          label: item.label,
          value: item.value,
        })),
      }),
    [items],
  );
}

/** What there is to say of the search: that it goes on, how many items it found, or that it found none. */
function saidOf(view: PaletteView): string {
  const { props, state } = view;
  if (state.loading) {
    return props.loadingText ?? "";
  }
  return state.items.length > 0
    ? props.resultsText(state.items.length)
    : props.emptyText;
}

/** The rows of the window: the input, the list, and the app's own under them. */
function rowsOf(view: PaletteView): ReactNode {
  const { classNames, props } = view;
  return (
    <>
      <PaletteControl view={view} />
      <Ark.Content asChild className={classNames.body}>
        <PaletteList view={view} />
      </Ark.Content>
      {Boolean(props.footer) && (
        <div className={classNames.footer} data-part="footer">
          {props.footer}
        </div>
      )}
    </>
  );
}

/** Nothing stays selected: a command runs, and is done. */
const NONE: string[] = [];

/**
 * What the window of a command palette holds, on Ark UI's Combobox, which
 * moves through the list with the keyboard. The list is always open, and
 * the dialog around it closes both, so Ark UI's own layer is off. It is
 * in the page only with the window, so what is typed goes with it.
 */
function PaletteWindow(
  props: Pick<PaletteView, "classNames" | "id" | "props">,
): ReactNode {
  const state: PaletteState = usePaletteState(props.props);
  const view: PaletteView = { ...props, state };
  const collection = useCollection(state.items);
  useResultsSaid(state.query, props.props.open ? saidOf(view) : "");

  return (
    <Ark.Root
      className={view.classNames.root}
      closeOnSelect={false}
      collection={collection}
      disableLayer
      ids={{ input: view.id }}
      inputBehavior="autohighlight"
      inputValue={state.text}
      loading={state.loading}
      open
      scrollToIndexFn={showItem}
      selectionBehavior="preserve"
      translations={UNSAID}
      value={NONE}
    >
      {rowsOf(view)}
    </Ark.Root>
  );
}

export { PaletteWindow };
