import type { Modifiers } from "./asks-the-browser.ts";
import { asksTheBrowser } from "./asks-the-browser.ts";

/** What is read of a press on a link. */
interface LinkPress extends Modifiers {
  readonly preventDefault: () => void;
}

/**
 * What a press on a link to `href` does where the app shows the page
 * itself: `onFollow` takes the place of loading it. Without `onFollow`,
 * and for a press with Ctrl, Cmd, Shift or Alt, the browser follows the
 * link.
 */
function followBy(
  href: string,
  onFollow: ((href: string) => void) | undefined,
): (event: LinkPress) => void {
  return (event: LinkPress): void => {
    if (onFollow !== undefined && !asksTheBrowser(event)) {
      event.preventDefault();
      onFollow(href);
    }
  };
}

export { followBy };
