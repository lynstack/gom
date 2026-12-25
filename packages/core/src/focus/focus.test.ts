import { describe, expect, it } from "vitest";

import type { Focusable } from "./focus.ts";
import { takeLostFocus } from "./focus.ts";

/** What has the focus in a page of these tests: something in the page, something that has left it, or a name the page gives when nothing has. */
type Holder = "body" | "documentElement" | "gone" | "held" | "none";

/** An element of these tests: how often it was given the focus, and how often the page was left to scroll to it. */
type Counted = Focusable & {
  readonly scrolled: number;
  readonly taken: number;
};

/** An element in a page where `holder` has the focus, which counts each time it is given the focus. */
function elementIn(holder: Holder): Counted {
  const body = { isConnected: true };
  const documentElement = { isConnected: true };
  const active = {
    body,
    documentElement,
    gone: { isConnected: false },
    held: { isConnected: true },
    none: undefined,
  }[holder];
  let taken = 0;
  let scrolled = 0;
  return {
    focus: (options: { readonly preventScroll: boolean }): void => {
      taken += 1;
      scrolled += options.preventScroll ? 0 : 1;
    },
    ownerDocument: { activeElement: active, body, documentElement },
    get scrolled(): number {
      return scrolled;
    },
    get taken(): number {
      return taken;
    },
  };
}

describe(takeLostFocus, () => {
  it.each<Holder>(["body", "documentElement", "none", "gone"])(
    "gives the element the focus once when the page names %s as what has it, and says so",
    (holder: Holder) => {
      const element = elementIn(holder);

      expect(takeLostFocus(element)).toBe(true);
      expect(element.taken).toBe(1);
    },
  );

  it("leaves the page where it is when it gives the element the focus", () => {
    const element = elementIn("gone");

    takeLostFocus(element);

    expect(element.scrolled).toBe(0);
  });

  it("leaves the focus with what has it in the page, and says so", () => {
    const element = elementIn("held");

    expect(takeLostFocus(element)).toBe(false);
    expect(element.taken).toBe(0);
  });
});
