"use client";

import { Combobox as Ark, useComboboxContext } from "@ark-ui/react/combobox";
import { useEffect, useImperativeHandle, useRef } from "react";
import type { ComboboxView } from "./combobox-view.ts";
import type { ReactNode } from "react";
import { closeOnceLeft } from "./close-once-left.ts";
import { describedBy } from "#src/shared/field-ids.ts";
import { keysOf } from "./combobox-keys.ts";
import { listId } from "./combobox-view.ts";
import { useFirstActive } from "./first-active.ts";

/** What is read of the input that the user types in. */
interface Typed {
  readonly value: string;
}

/** Gives the value of the last draw to what outlives it. */
function useLatest<Value>(value: Value): () => Value {
  const latest = useRef(value);
  useEffect(() => {
    latest.current = value;
  });
  return () => latest.current;
}

/**
 * Takes what the user types from the event itself, and not from Ark UI,
 * which tells of it a moment later: a letter typed in between would be
 * lost. An emptied text has no active option: the one that the text
 * found is not what the user asks for now.
 */
function useTyping({ state }: ComboboxView): (text: string) => void {
  const { clearHighlightValue } = useComboboxContext();
  return (text: string): void => {
    state.type(text);
    if (text.trim() === "") {
      clearHighlightValue();
    }
  };
}

/**
 * The input of a combobox. Of one value, it has its whole text selected
 * when it takes the focus, so that what is typed next takes its place.
 */
function ComboboxInput(props: { readonly view: ComboboxView }): ReactNode {
  const { classNames, core, id, input, state, whole } = props.view;
  const { field } = core;
  const { description, error, required = false } = field;
  const single = core.removeLabel === undefined;
  const isOpen = useLatest(state.open);
  const type = useTyping(props.view);
  useFirstActive(state);
  useImperativeHandle<HTMLInputElement | null, HTMLInputElement | null>(
    field.ref,
    () => input.current,
    [input],
  );

  function selectWhole(): void {
    // A press in a text that is open already only places the caret.
    if (single && !state.typing && !state.open) {
      whole.select();
    }
  }

  return (
    <Ark.Input
      aria-controls={listId(id)}
      aria-describedby={describedBy(id, description, error)}
      aria-disabled={field.busy === true ? true : undefined}
      aria-required={required ? true : undefined}
      className={classNames.input}
      data-typed={state.text === "" ? undefined : true}
      onBlur={(event: { readonly currentTarget: Element }) => {
        closeOnceLeft(event.currentTarget, isOpen);
      }}
      onChange={(event: { readonly currentTarget: Typed }) => {
        type(event.currentTarget.value);
      }}
      onClick={selectWhole}
      onFocus={selectWhole}
      onKeyDown={keysOf(props.view)}
      placeholder={state.held.length === 0 ? field.placeholder : undefined}
      ref={input}
      // The browser asks for a selection, and not for a text.
      required={required && state.held.length === 0}
    />
  );
}

export { ComboboxInput };
