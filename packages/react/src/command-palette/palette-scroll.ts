/** What Ark UI says of the item to bring into view. */
interface Shown {
  readonly getElement: () => HTMLElement | null;
}

/** The room left between an item and the edge of what scrolls, in px: the padding of the list. */
const ROOM = 8;

/** How far what scrolls must go for `item` to be in view, in px: below 0 to go up, and 0 when it is. */
function wayTo(item: Element, scroller: Element): number {
  const box = item.getBoundingClientRect();
  const view = scroller.getBoundingClientRect();
  const over = box.top - ROOM - view.top;
  const under = box.bottom + ROOM - view.bottom;
  return over < 0 ? over : Math.max(under, 0);
}

/**
 * Brings an item into view. For the first one that can be selected the
 * list goes back to its top, so that the heading above it shows too,
 * which Ark UI leaves out of sight.
 */
function showItem({ getElement }: Shown): void {
  const item = getElement();
  const scroller = item?.closest('[data-part="body"]');
  if (!item || !scroller) {
    return;
  }
  const first = scroller.querySelector(
    '[role="option"]:not([aria-disabled="true"])',
  );
  scroller.scrollTop =
    item === first ? 0 : scroller.scrollTop + wayTo(item, scroller);
}

export { showItem };
