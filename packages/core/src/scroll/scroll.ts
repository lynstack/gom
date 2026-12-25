/**
 * What `scrollsUnreached` reads of an element. The page's own `Element`
 * is one.
 */
interface Scroller {
  /** How tall it is, in px. */
  readonly clientHeight: number;
  /** How tall what it holds is, in px. */
  readonly scrollHeight: number;
  /** What it holds that matches `selectors`. */
  readonly querySelectorAll: (selectors: string) => { readonly length: number };
}

/**
 * What can take the focus by Tab: a link, a control, what a person
 * edits or plays, a frame, and what a tabindex puts in the order.
 */
const FOCUSABLE = [
  "a[href]",
  "area[href]",
  "button",
  // HTML matches the value of `type` in any case.
  'input:not([type="hidden"])',
  "select",
  "textarea",
  "details > summary:first-of-type",
  "iframe",
  "audio[controls]",
  "video[controls]",
  '[contenteditable]:not([contenteditable="false" i])',
  "[tabindex]",
];

/**
 * What takes one of them out of the order: it is disabled, its tabindex
 * is under zero, or it stands in a part of the page that is hidden with
 * `hidden`, or that `inert` puts out of reach.
 */
const UNREACHED =
  ':disabled, [tabindex^="-"], [hidden], [hidden] *, [inert], [inert] *';

/** What takes the focus by Tab. */
const TAKES_FOCUS = FOCUSABLE.map(
  (what: string) => `${what}:not(${UNREACHED})`,
).join(", ");

/**
 * Whether `element` scrolls and holds nothing that takes the focus by
 * Tab. The keys scroll what has the focus, so such an element must take
 * it itself, with `tabindex="0"`: one that holds a control is scrolled as
 * the focus moves to that control. Read it before the element has that
 * tabindex, which is not counted as its own content.
 *
 * It reads the attributes and not the styles: a control that a style
 * hides, with `display: none` or `visibility: hidden`, still counts as
 * one that takes the focus. Hide such a part with `hidden` or `inert`.
 */
function scrollsUnreached(element: Scroller): boolean {
  return (
    element.scrollHeight > element.clientHeight &&
    element.querySelectorAll(TAKES_FOCUS).length === 0
  );
}

export { scrollsUnreached };
export type { Scroller };
