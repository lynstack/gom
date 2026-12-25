import { describe, expect, it } from "vitest";

import { ringFaults } from "./ring-checks.ts";

const TOKENS = ["accent", "card", "muted", "popover", "primary", "success"];

/** A ring that stands 2 px away from its part. */
const AWAY =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
/** A ring inside the edge of its part. */
const INSIDE =
  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring";

describe(ringFaults, () => {
  it("finds nothing for a ring on the page, whatever its own part fills with", () => {
    expect(
      ringFaults([[["element", `${AWAY} bg-primary`]]], {}, TOKENS),
    ).toStrictEqual([]);
  });

  it("takes a ring that stands away from its part as drawn on the fill of what holds it", () => {
    const parts = [
      ["root", "bg-primary"],
      ["closeTrigger", `${AWAY} hover:bg-accent`],
    ] as const;

    expect(
      ringFaults([parts], { closeTrigger: ["root"] }, TOKENS),
    ).toStrictEqual(["closeTrigger: no pairing measures ring on primary"]);
  });

  it("finds nothing where the fill of what holds the part is one the ring is measured on", () => {
    const parts = [
      ["root", "bg-success"],
      ["closeTrigger", AWAY],
    ] as const;

    expect(
      ringFaults([parts], { closeTrigger: ["root"] }, TOKENS),
    ).toStrictEqual([]);
  });

  it("takes a ring inside its part as drawn on the part's own fill", () => {
    expect(
      ringFaults([[["element", `${INSIDE} bg-primary`]]], {}, TOKENS),
    ).toStrictEqual(["element: no pairing measures ring on primary"]);
  });

  it("goes on to what holds a part whose only fill is under a variant", () => {
    const parts = [
      ["content", "bg-primary"],
      ["list", "bg-clip-padding"],
      ["item", `${INSIDE} data-highlighted:bg-accent`],
    ] as const;

    expect(
      ringFaults([parts], { item: ["list", "content"] }, TOKENS),
    ).toStrictEqual(["item: no pairing measures ring on primary"]);
  });

  it("stops at the first part that is filled at rest", () => {
    const parts = [
      ["root", "bg-primary"],
      ["content", "bg-popover"],
      ["body", INSIDE],
    ] as const;

    expect(
      ringFaults([parts], { body: ["content", "root"] }, TOKENS),
    ).toStrictEqual([]);
  });

  it("measures a tint over each surface of a page", () => {
    const parts = [
      ["root", "bg-primary/20"],
      ["closeTrigger", AWAY],
    ] as const;

    expect(
      ringFaults([parts], { closeTrigger: ["root"] }, TOKENS),
    ).toStrictEqual([
      "closeTrigger: no pairing measures ring on primary at 20% over background",
      "closeTrigger: no pairing measures ring on primary at 20% over card",
      "closeTrigger: no pairing measures ring on primary at 20% over popover",
    ]);
  });

  it("reads every selection, and names a fault once", () => {
    const filled = [
      ["root", "bg-primary"],
      ["closeTrigger", AWAY],
    ] as const;
    const plain = [
      ["root", ""],
      ["closeTrigger", AWAY],
    ] as const;

    expect(
      ringFaults([plain, filled, filled], { closeTrigger: ["root"] }, TOKENS),
    ).toStrictEqual(["closeTrigger: no pairing measures ring on primary"]);
  });

  it("finds a part of several that draws a ring while nothing says what holds it", () => {
    const parts = [
      ["root", "bg-success"],
      ["closeTrigger", AWAY],
    ] as const;

    expect(ringFaults([parts], {}, TOKENS)).toStrictEqual([
      "closeTrigger: draws a ring, and nothing says what holds it",
    ]);
  });

  it("finds a holder that is no part, and a part said to be held that draws no ring", () => {
    const parts = [
      ["root", ""],
      ["closeTrigger", AWAY],
    ] as const;

    expect(
      ringFaults([parts], { closeTrigger: ["rot"], root: [] }, TOKENS),
    ).toStrictEqual([
      "closeTrigger: rot, said to hold it, is no part",
      "root: is said to be held, and draws no ring",
    ]);
  });

  it("finds a ring laid at an opacity, which no pairing measures", () => {
    expect(
      ringFaults([[["element", "focus-visible:outline-ring/50"]]], {}, TOKENS),
    ).toStrictEqual([
      "element: focus-visible:outline-ring/50 lays the ring at an opacity",
    ]);
  });
});
