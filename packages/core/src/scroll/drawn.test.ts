import { describe, expect, it } from "vitest";
import { isDrawn } from "./drawn.ts";

/** An element with a box and `visibility: hidden`, whose browser says so only when it is asked. */
const invisible = {
  checkVisibility: (options: {
    readonly visibilityProperty: boolean;
  }): boolean => !options.visibilityProperty,
  getClientRects: (): { readonly length: number } => ({ length: 1 }),
};

describe(isDrawn, () => {
  it("does not take for drawn what `visibility` hides", () => {
    expect(isDrawn(invisible)).toBe(false);
  });

  it("goes by the boxes where the browser has no word of its own", () => {
    const { getClientRects } = invisible;

    expect(isDrawn({ getClientRects })).toBe(true);
    expect(isDrawn({ getClientRects: () => ({ length: 0 }) })).toBe(false);
  });
});
