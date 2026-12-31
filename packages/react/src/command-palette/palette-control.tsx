"use client";

import { Combobox as Ark } from "@ark-ui/react/combobox";
import { Dialog as ArkDialog } from "@ark-ui/react/dialog";
import type { PaletteView } from "./palette-view.ts";
import type { ReactNode } from "react";
import { SearchIcon } from "#src/icons/search.tsx";
import { Spinner } from "#src/spinner/spinner.tsx";
import { enterOf } from "./palette-keys.ts";
import { listId } from "./palette-view.ts";
import { useBestActive } from "./best-active.ts";

/** What is read of the input that the user types in. */
interface Typed {
  readonly value: string;
}

/** The sign of a search before the input, which gives way to a spinner while more items are fetched than those that show. */
function iconOf({ classNames, state }: PaletteView): ReactNode {
  return (
    <span className={classNames.icon} data-part="icon">
      {state.loading && state.items.length > 0 ? <Spinner /> : <SearchIcon />}
    </span>
  );
}

/**
 * The input, which keeps the focus while the user moves through the list.
 * It takes what is typed from the event itself, and not from Ark UI,
 * which tells of it a moment later: a letter typed in between would be
 * lost.
 */
function inputOf(view: PaletteView): ReactNode {
  const { classNames, id, props, state } = view;
  return (
    <Ark.Input
      aria-controls={listId(id)}
      aria-expanded={state.items.length > 0}
      aria-label={props.label}
      className={classNames.input}
      enterKeyHint="go"
      onChange={(event: { readonly currentTarget: Typed }) => {
        state.type(event.currentTarget.value);
      }}
      onKeyDown={enterOf(view)}
      placeholder={props.placeholder}
      ref={props.ref}
    />
  );
}

/** The row at the top of a command palette: its input, and the button that closes it. */
function PaletteControl(props: { readonly view: PaletteView }): ReactNode {
  const { view } = props;
  const { classNames } = view;
  useBestActive(view.state);
  return (
    <Ark.Control className={classNames.control}>
      {iconOf(view)}
      {inputOf(view)}
      <ArkDialog.CloseTrigger className={classNames.closeTrigger}>
        {view.props.closeLabel}
      </ArkDialog.CloseTrigger>
    </Ark.Control>
  );
}

export { PaletteControl };
