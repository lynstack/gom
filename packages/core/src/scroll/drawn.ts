/** What says whether an element is drawn: the browser's own word, where it has one, and the element's boxes. */
interface Drawable {
  readonly checkVisibility?: () => boolean;
  readonly getClientRects: () => { readonly length: number };
}

/** Whether `element` is drawn: no style keeps it, or what holds it, out of the page. */
function isDrawn(element: Drawable): boolean {
  // Safari has `checkVisibility` from 17.4. Before it, what is not drawn
  // is what has no box.
  return element.checkVisibility?.() ?? element.getClientRects().length > 0;
}

export { isDrawn };
