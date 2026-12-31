import { enabledIn, listId } from "./palette-view.ts";
import type { PaletteView } from "./palette-view.ts";

/** What is read of the press of a key in the input. */
interface KeyPress {
  readonly currentTarget: {
    readonly getAttribute: (name: string) => string | null;
    readonly ownerDocument: Pick<Document, "querySelector">;
  };
  readonly key: string;
  readonly nativeEvent: { readonly isComposing: boolean };
  readonly preventDefault: () => void;
  readonly repeat: boolean;
}

/** The item that Enter runs: the one that the input says is active, while it is in the list. */
function activeOf(input: KeyPress["currentTarget"]): HTMLElement | undefined {
  const id = input.getAttribute("aria-activedescendant");
  return id === null
    ? undefined
    : (input.ownerDocument.querySelector<HTMLElement>(`[id="${id}"]`) ??
        undefined);
}

/**
 * The first item that the text found, which Ark UI makes the active one
 * only a moment after the last letter. While the app fetches items, those
 * that show may answer the text before, so there is none.
 */
function firstFound(
  input: KeyPress["currentTarget"],
  { id, state }: PaletteView,
): HTMLElement | undefined {
  const [first] = enabledIn(state);
  return first === undefined || state.loading
    ? undefined
    : (input.ownerDocument.querySelector<HTMLElement>(
        `[id="${listId(id)}"] [data-value="${CSS.escape(first.value)}"]`,
      ) ?? undefined);
}

/**
 * What Enter does in the input, before Ark UI meets it: it presses the
 * active item, so that a link is followed as when it is clicked. An Enter
 * that an input method takes to write a word is left to it, and one that
 * is held does nothing more.
 */
function enterOf(view: PaletteView): (event: KeyPress) => void {
  return (event: KeyPress): void => {
    if (event.key !== "Enter" || event.nativeEvent.isComposing) {
      return;
    }
    event.preventDefault();
    if (!event.repeat) {
      const input = event.currentTarget;
      (activeOf(input) ?? firstFound(input, view))?.click();
    }
  };
}

export { enterOf };
