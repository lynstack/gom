import type { MouseEvent } from "react";

/** Whether a press on a link asks the browser for another tab or window, or to save what it leads to. */
function asksTheBrowser(event: MouseEvent): boolean {
  return event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
}

export { asksTheBrowser };
