/**
 * What `takeLostFocus` reads of an element, and of the page it is in.
 * The page's own `HTMLElement` is one.
 */
interface Focusable {
  /** Gives it the focus. With `preventScroll`, the page stays where it is. */
  readonly focus: (options: { readonly preventScroll: boolean }) => void;
  readonly ownerDocument: {
    /**
     * What has the focus. When nothing has, a browser names the body,
     * the document's own element, or nothing.
     */
    readonly activeElement:
      { readonly isConnected: boolean } | null | undefined;
    readonly body: unknown;
    readonly documentElement: unknown;
  };
}

/**
 * Whether nothing in the page has the focus: none was given yet, or
 * what had it has left the page. A browser then names the body, the
 * document's own element or nothing, and jsdom what has left.
 */
function focusIsLost(page: Focusable["ownerDocument"]): boolean {
  const { activeElement } = page;
  return (
    activeElement?.isConnected !== true ||
    activeElement === page.body ||
    activeElement === page.documentElement
  );
}

/**
 * Gives `element` the focus when nothing in the page has it, as when
 * the button a person pressed has left the page with what it stood in.
 * The keyboard and a screen reader then go on from `element`, and not
 * from the top of the page. What still has the focus keeps it: a field
 * a person is typing in, a link of the page's header. The page does not
 * scroll to `element`: after a link to another page, a browser that
 * gave the link no focus would jump to an element far down the new one.
 * `element` must be able to take the focus, by a `tabindex` when it is
 * no control.
 *
 * @returns Whether `element` took the focus.
 */
function takeLostFocus(element: Focusable): boolean {
  if (!focusIsLost(element.ownerDocument)) {
    return false;
  }
  element.focus({ preventScroll: true });
  return true;
}

export { takeLostFocus };
export type { Focusable };
