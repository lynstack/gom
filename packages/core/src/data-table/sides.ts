/** What the box of a table says while columns are scrolled out of sight at each of its sides: the shadow of the pinned ones reads it. */
const HIDDEN = { end: "data-hidden-end", start: "data-hidden-start" } as const;

/** Says on `viewport` at which of its sides columns are hidden. */
function showSides(viewport: Element): void {
  const { clientWidth, scrollWidth } = viewport;
  // The browser counts backward in a text that runs from the right.
  const scrolled = Math.abs(viewport.scrollLeft);
  viewport.toggleAttribute(HIDDEN.start, scrolled > 0);
  viewport.toggleAttribute(
    HIDDEN.end,
    scrolled + clientWidth < scrollWidth - 1,
  );
}

/**
 * Says on the box of a table, from now on, at which of its sides columns
 * are scrolled out of sight. It gives what stops it.
 */
function watchSides(viewport: Element): () => void {
  const look = (): void => {
    showSides(viewport);
  };
  const sizes = new ResizeObserver(look);
  sizes.observe(viewport);
  for (const held of viewport.children) {
    sizes.observe(held);
  }
  viewport.addEventListener("scroll", look, { passive: true });
  look();
  return (): void => {
    sizes.disconnect();
    viewport.removeEventListener("scroll", look);
  };
}

export { watchSides };
