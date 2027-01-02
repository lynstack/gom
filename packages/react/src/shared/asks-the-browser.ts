/** The keys that may be held with a press, of the pointer or of another key. */
interface Modifiers {
  readonly altKey: boolean;
  readonly ctrlKey: boolean;
  readonly metaKey: boolean;
  readonly shiftKey: boolean;
}

/** Whether a press on a link asks the browser for another tab or window, or to save what it leads to. */
function asksTheBrowser(event: Modifiers): boolean {
  return event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
}

export { asksTheBrowser };
export type { Modifiers };
