"use client";

import { Combobox as Ark } from "@ark-ui/react/combobox";
import { CloseIcon } from "#src/shared/close-icon.tsx";
import type { ComboboxView } from "./combobox-view.ts";
import { DownIcon } from "#src/shared/down-icon.tsx";
import { PartRoot } from "#src/shared/part-root.tsx";
import type { ReactNode } from "react";
import { Spinner } from "#src/spinner/spinner.tsx";
import { labelId } from "#src/shared/field-ids.ts";
import { listId } from "./combobox-view.ts";

/** An app gives the buttons no attribute. */
const NONE = {};

/** The button that clears the selection, while there is one, and gives the focus to the input. */
function clearOf(view: ComboboxView): ReactNode {
  const { classNames, core, input, state } = view;
  const { busy = false, clearLabel, disabled } = core.field;
  return (
    Boolean(clearLabel) &&
    state.held.length > 0 && (
      <button
        aria-disabled={busy ? true : undefined}
        aria-label={clearLabel}
        className={classNames.clearTrigger}
        data-part="clear-trigger"
        disabled={disabled}
        onClick={() => {
          if (!busy) {
            state.clear();
            input.current?.focus();
          }
        }}
        tabIndex={-1}
        type="button"
      >
        <CloseIcon className={classNames.clearIcon} data-part="clear-icon" />
      </button>
    )
  );
}

/**
 * The arrow that opens the list, named by the label of the combobox, and
 * not by the words in English that Ark UI gives it. It gives way to a
 * spinner in the loading state, and while options load.
 */
function triggerOf(view: ComboboxView): ReactNode {
  const { classNames, core, id } = view;
  const { busy = false, loadingText } = core.field;
  const indicator = (
    <span className={classNames.indicator} data-part="indicator">
      {busy || Boolean(loadingText) ? <Spinner /> : <DownIcon />}
    </span>
  );
  return (
    <Ark.Trigger asChild className={classNames.trigger}>
      <PartRoot
        app={NONE}
        aria-controls={listId(id)}
        aria-disabled={busy ? true : undefined}
        aria-labelledby={labelId(id)}
        as="button"
        without="aria-label"
      >
        {indicator}
      </PartRoot>
    </Ark.Trigger>
  );
}

/** The buttons at the end of the box. Tab passes them over: the input does what they do, and a finger or a screen reader finds them. */
function ComboboxActions(props: { readonly view: ComboboxView }): ReactNode {
  const { view } = props;
  return (
    <div className={view.classNames.actions} data-part="actions">
      {clearOf(view)}
      {triggerOf(view)}
    </div>
  );
}

export { ComboboxActions };
