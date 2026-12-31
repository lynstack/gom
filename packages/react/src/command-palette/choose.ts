import type { MouseEvent } from "react";

import type { CommandPaletteItem } from "./command-palette-item.ts";
import type { CommandPaletteProps } from "./command-palette-props.ts";
import { asksTheBrowser } from "#src/shared/asks-the-browser.ts";

/**
 * Runs `action` once the palette has given the focus back. Ark UI does so
 * in a timer that it sets when the window closes, which is set by the
 * time the first of these two runs. An action that ran before would have
 * the focus it moves taken back, and a dialog that it opens would return
 * the focus to the input of the palette, which is gone.
 */
function onceFocusIsBack(action: () => void): void {
  setTimeout(() => {
    setTimeout(action, 0);
  }, 0);
}

/**
 * What a press on `item` does: the palette closes, then the browser
 * follows its link, or the app runs it. A press that asks the browser for
 * another tab leaves the palette open, and one while the palette closes
 * does nothing.
 */
function pressOf(
  item: CommandPaletteItem,
  { onOpenChange, open }: CommandPaletteProps,
): (event: MouseEvent) => void {
  return (event: MouseEvent): void => {
    const { href, onSelect } = item;
    if (!open) {
      event.preventDefault();
      return;
    }
    if (href !== undefined && asksTheBrowser(event)) {
      return;
    }
    onOpenChange(false);
    if (onSelect !== undefined) {
      event.preventDefault();
      onceFocusIsBack(onSelect);
    }
  };
}

export { pressOf };
