/**
 * The script that says, before the first paint, that the page is on a
 * machine of Apple's, whose key for a shortcut is Command and not
 * Control: what names the shortcut of the search then shows the right
 * key at once, with nothing for the browser to draw a second time.
 */
const PLATFORM_SCRIPT = `if (/mac|iphone|ipad/iu.test(navigator.userAgentData?.platform ?? navigator.platform)) {
  document.documentElement.dataset.apple = "";
}`;

/** The shortcut of the search, as `aria-keyshortcuts` writes it: on either kind of machine. */
const SHORTCUT = "Meta+K Control+K";

/** Whether `event` is the shortcut of the search: K with Command or Control, and no other key held. */
function isShortcut(event: KeyboardEvent): boolean {
  return (
    event.key.toLowerCase() === "k" &&
    (event.metaKey || event.ctrlKey) &&
    !event.altKey &&
    !event.shiftKey
  );
}

export { PLATFORM_SCRIPT, SHORTCUT, isShortcut };
