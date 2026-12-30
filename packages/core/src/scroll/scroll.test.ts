import { describe, expect, it } from "vitest";

import type { Scroller } from "./scroll.ts";
import { scrollsUnreached } from "./scroll.ts";

/** An element as tall as `clientHeight`, whose content is as tall as `scrollHeight` and holds `controls` controls. */
function scroller(
  scrollHeight: number,
  clientHeight: number,
  controls: number,
): Scroller {
  return {
    clientHeight,
    querySelectorAll: () => ({ length: controls }),
    scrollHeight,
  };
}

describe(scrollsUnreached, () => {
  it("is true of an element that scrolls and holds no control", () => {
    expect(scrollsUnreached(scroller(300, 200, 0))).toBe(true);
  });

  it.each([
    [500, 300, true],
    [300, 300, false],
  ])(
    "asks one that is no taller than its place whether it scrolls sideways: %i px in %i is %j",
    (scrollWidth, clientWidth, unreached) => {
      expect(
        scrollsUnreached({
          ...scroller(200, 200, 0),
          clientWidth,
          scrollWidth,
        }),
      ).toBe(unreached);
    },
  );

  it("is false of an element that scrolls sideways and holds a control, which the focus reaches", () => {
    expect(
      scrollsUnreached({
        ...scroller(200, 200, 1),
        clientWidth: 300,
        scrollWidth: 500,
      }),
    ).toBe(false);
  });

  it("is false of an element that holds all its content", () => {
    expect(scrollsUnreached(scroller(200, 200, 0))).toBe(false);
  });

  it("is false of an element that scrolls and holds a control, which the focus reaches", () => {
    expect(scrollsUnreached(scroller(300, 200, 1))).toBe(false);
  });

  // What it takes for a control needs a page to match it on: the binding's
  // test of what holds a part that scrolls has a row for each kind.
  it("asks an element that scrolls once, for every kind of what takes the focus at once", () => {
    const asked: string[] = [];
    scrollsUnreached({
      clientHeight: 200,
      querySelectorAll: (selectors: string) => {
        asked.push(selectors);
        return { length: 1 };
      },
      scrollHeight: 300,
    });

    expect(asked).toHaveLength(1);
    expect(asked[0]).toContain("button");
  });
});
