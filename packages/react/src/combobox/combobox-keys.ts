import type { ComboboxView } from "./combobox-view.ts";
import { firstOf } from "./combobox-rows.ts";

/** What is read of the press of a key in the input. */
interface KeyPress {
  readonly currentTarget: {
    readonly getAttribute: (name: string) => string | null;
    readonly ownerDocument: {
      readonly querySelector: (selectors: string) => Element | null;
    };
    readonly parentElement: Element | null;
    readonly selectionEnd: number | null;
    readonly selectionStart: number | null;
  };
  readonly key: string;
  readonly nativeEvent: { readonly isComposing: boolean };
  readonly preventDefault: () => void;
  readonly repeat: boolean;
}

/** The place of the last one of a list. */
const LAST = -1;

/** Gives the focus to the last chip before the input, if there is one, and says whether it did. */
function enterChips(place: Element | null): boolean {
  const last = [
    ...(place?.querySelectorAll<HTMLElement>("ul button") ?? []),
  ].at(LAST);
  last?.focus();
  return last !== undefined;
}

/** Selects the row of `value`, or removes it where several values are held and it is one, as Ark UI does. */
function take(view: ComboboxView, value: string): void {
  const { core, state } = view;
  if (core.removeLabel === undefined) {
    state.pick([value]);
    state.show(false, true);
    return;
  }
  state.pick(
    core.values.includes(value)
      ? core.values.filter((one: string) => one !== value)
      : [...core.values, value],
  );
}

/**
 * What Enter does while no option is active, or whether it is left to
 * Ark UI, which would drop what was typed. It selects the first option
 * that the text found, which Ark UI makes the active one only a moment
 * after the last letter; keeps a text that finds nothing, to be
 * corrected; and clears the selection once the text was emptied. Where
 * the app searches, the options may still be those of the text before,
 * so the text is kept.
 */
function enter(view: ComboboxView): boolean {
  const { core, state } = view;
  if (!state.open || !state.typing) {
    return false;
  }
  if (state.query === "") {
    state.show(false, false);
    return true;
  }
  const first = firstOf(state.rows);
  if (first !== undefined && core.field.filter !== "none") {
    take(view, first);
  }
  return true;
}

/** Whether the option that `input` says is active is in the list: until Ark UI has followed the text, it may be one that has left it. */
function hasActive(input: KeyPress["currentTarget"]): boolean {
  const id = input.getAttribute("aria-activedescendant");
  return (
    id !== null && input.ownerDocument.querySelector(`[id="${id}"]`) !== null
  );
}

/** Takes the keys of the input that Ark UI has no answer for, or another one, and says whether it took this one. */
function takesKey(event: KeyPress, view: ComboboxView): boolean {
  const input = event.currentTarget;
  if (event.key === "Enter") {
    return !hasActive(input) && enter(view);
  }
  const leads = event.key === "ArrowLeft" || event.key === "Backspace";
  const atStart = input.selectionStart === 0 && input.selectionEnd === 0;
  return leads && !event.repeat && atStart && enterChips(input.parentElement);
}

/**
 * What a key does in the input of a combobox, before Ark UI meets it. A
 * key that an input method takes to write a word, as Telex does, is left
 * to it.
 */
function keysOf(view: ComboboxView): (event: KeyPress) => void {
  return (event: KeyPress): void => {
    if (event.nativeEvent.isComposing) {
      return;
    }
    view.whole.settle();
    if (takesKey(event, view)) {
      event.preventDefault();
    }
  };
}

export { keysOf };
