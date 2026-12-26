import { describe, expect, it } from "vitest";

import { firstReached, radioReached } from "./reached.ts";

/** A choice of a group, as these tests write one. */
interface Choice {
  readonly disabled?: boolean;
  readonly value: string;
}

const FIRST: Choice = { value: "một" };
const SECOND: Choice = { value: "hai" };
const OFF: Choice = { disabled: true, value: "tắt" };
const NONE: readonly Choice[] = [];

describe("the control of a group that the keyboard reaches", () => {
  it("first is the first, when it can take the focus", () => {
    expect(firstReached([FIRST, SECOND])).toBe(FIRST);
  });

  it("first is the first that is not disabled", () => {
    expect(firstReached([OFF, SECOND, FIRST])).toBe(SECOND);
  });

  it("first is the first of all, when every one is disabled", () => {
    expect(firstReached([OFF, { ...OFF }])).toBe(OFF);
  });

  it("first is none, of no choices", () => {
    expect(firstReached(NONE)).toBeUndefined();
  });

  it("of radio buttons is the choice that holds", () => {
    expect(radioReached([FIRST, SECOND, OFF], "hai")).toBe(SECOND);
  });

  it("of radio buttons is the first that can take the focus while none holds, or while a value holds that no choice has", () => {
    expect(radioReached([OFF, FIRST, SECOND], NONE.at(0)?.value)).toBe(FIRST);
    expect(radioReached([OFF, FIRST, SECOND], "ba")).toBe(FIRST);
  });

  it("of radio buttons is the first that can take the focus while the choice that holds is disabled", () => {
    expect(radioReached([FIRST, SECOND, OFF], "tắt")).toBe(FIRST);
  });
});
