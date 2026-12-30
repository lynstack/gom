/** How many frames Ark UI has to close a list that the focus left. */
const FRAMES = 3;

/**
 * Closes the list of `input` once the focus has gone on from it. Ark UI
 * closes it by itself, but watches the focus only from the frame after
 * the list opened, and hears nothing when the focus goes from the last
 * field of the page to the browser: the list would stay open for good.
 * So when the list is still open a few frames later, Ark UI is told again
 * of what has the focus. It is not closed by hand, which gives the focus
 * back to the input.
 */
function closeOnceLeft(input: Element, isOpen: () => boolean): void {
  let frames = 0;

  function look(): void {
    const { activeElement } = input.ownerDocument;
    if (activeElement === input || !isOpen()) {
      return;
    }
    if (frames === FRAMES) {
      activeElement?.dispatchEvent(
        new FocusEvent("focusin", { bubbles: true }),
      );
      return;
    }
    frames += 1;
    requestAnimationFrame(look);
  }

  requestAnimationFrame(look);
}

export { closeOnceLeft };
