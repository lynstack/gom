/**
 * What a part of the page holds that takes the focus by Tab, and whether
 * a part that scrolls must take it itself.
 */
import { isDrawn } from "./drawn.ts";

/**
 * What `scrollsUnreached` reads of an element. The page's own `Element`
 * is one.
 */
interface Scroller {
  /** How tall it is, in px. */
  readonly clientHeight: number;
  /** How tall what it holds is, in px. */
  readonly scrollHeight: number;
  /** How wide it is, in px. Left out, it is not asked whether it scrolls sideways. */
  readonly clientWidth?: number;
  /** How wide what it holds is, in px. */
  readonly scrollWidth?: number;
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

/** Whether `element` scrolls, up and down or sideways. */
function scrolls(element: Scroller): boolean {
  const { clientHeight, clientWidth = 0, scrollHeight, scrollWidth } = element;
  return (
    scrollHeight > clientHeight || (scrollWidth ?? clientWidth) > clientWidth
  );
}

/**
 * Whether `element` scrolls, up and down or sideways, and holds nothing
 * that takes the focus by Tab. The keys scroll what has the focus, so such an element must take
 * it itself, with `tabindex="0"`: one that holds a control is scrolled as
 * the focus moves to that control. Read it before the element has that
 * tabindex, which is not counted as its own content.
 *
 * It reads the attributes and not the styles: a control that a style
 * hides, with `display: none` or `visibility: hidden`, still counts as
 * one that takes the focus. Hide such a part with `hidden` or `inert`.
 */
function scrollsUnreached(element: Scroller): boolean {
  return scrolls(element) && element.querySelectorAll(TAKES_FOCUS).length === 0;
}

/** The name and the form of the group that `control` is a radio button of, or nothing when it is of none. */
function groupOf(
  control: Element,
): { readonly form: unknown; readonly name: string } | undefined {
  return control instanceof HTMLInputElement &&
    control.type === "radio" &&
    control.name !== ""
    ? { form: control.form, name: control.name }
    : undefined;
}

/**
 * Whether Tab stops at `control`, one of `controls`, as far as its group
 * goes: a group of radio buttons is one stop. It is the one that is
 * chosen, or, with none, the one that has the focus, else the first.
 */
function isStopOfItsGroup(
  control: Element,
  controls: readonly Element[],
): boolean {
  const group = groupOf(control);
  if (group === undefined) {
    return true;
  }
  const radios = controls.filter((other: Element) => {
    const its = groupOf(other);
    return its?.name === group.name && its.form === group.form;
  });
  const stop =
    radios.find((radio: Element) => radio.matches(":checked")) ??
    radios.find((radio: Element) => radio.matches(":focus")) ??
    radios[0];
  return stop === control;
}

/**
 * What Tab stops at inside `element`, in the order of the page: what
 * takes the focus by Tab and is drawn, with one stop for a group of radio
 * buttons. It goes by the order of the page alone, so a `tabindex` over
 * zero changes nothing, and it does not look inside a frame or a shadow
 * root. In an `element` that is not drawn itself nothing is, so there it
 * leaves nothing out: a page that lays nothing out, as a test outside a
 * browser has it, is such a one.
 */
function tabStopsOf(element: Element): readonly Element[] {
  const laidOut = isDrawn(element);
  const controls = [...element.querySelectorAll(TAKES_FOCUS)].filter(
    (control: Element) => !laidOut || isDrawn(control),
  );
  return controls.filter((control: Element) =>
    isStopOfItsGroup(control, controls),
  );
}

export { scrollsUnreached, tabStopsOf };
export type { Scroller };
