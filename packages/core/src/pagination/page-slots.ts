/**
 * Which pages a pagination shows, as plain numbers: no page of the
 * document is read here.
 */

/** A place in the row: a page by its number, or the gap that stands for the pages left out before or after the current one. */
type PageSlot = number | "gap-before" | "gap-after";

/** The most places a row has, so that it keeps its width while the user moves through the pages. */
const MOST = 7;

/** The places at the far end of a row that starts at one end: the gap, and the page at the other end. */
const FAR_END = 2;

/** How many pages a row shows from the end that the current page is near. */
const FROM_AN_END = MOST - FAR_END;

/** The numbers from `first` to `last`, both included. */
function numbers(first: number, last: number): readonly number[] {
  return Array.from(
    { length: Math.max(last - first + 1, 0) },
    (_none: unknown, at: number) => first + at,
  );
}

/**
 * `page` as a page that there is, from 1 to `pageCount`: a whole number,
 * and 1 for what is no number, as an address that someone typed gives.
 */
function pageWithin(page: number, pageCount: number): number {
  return page >= 1 ? Math.min(Math.floor(page), pageCount) : 1;
}

/**
 * The places of the row for `page` of `pageCount`: every page when there
 * are seven or fewer, and otherwise always seven places, with the first
 * page, the last, and those around `page`.
 */
function pageSlots(page: number, pageCount: number): readonly PageSlot[] {
  if (pageCount <= MOST) {
    return numbers(1, pageCount);
  }
  // At an end, a gap would stand for one page alone, or for none.
  if (page < FROM_AN_END) {
    return [...numbers(1, FROM_AN_END), "gap-after", pageCount];
  }
  if (page > pageCount - FROM_AN_END + 1) {
    return [
      1,
      "gap-before",
      ...numbers(pageCount - FROM_AN_END + 1, pageCount),
    ];
  }
  return [1, "gap-before", page - 1, page, page + 1, "gap-after", pageCount];
}

export { pageSlots, pageWithin };
export type { PageSlot };
