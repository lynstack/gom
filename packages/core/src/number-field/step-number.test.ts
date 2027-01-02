import { describe, expect, it } from "vitest";
import { isAtEnd, stepNumber } from "./step-number.ts";
import type { StepRules } from "./step-number.ts";

/** What a test says of its steps: whole numbers, unless it says more. */
type Steps = Partial<StepRules> & Pick<StepRules, "step">;

describe(stepNumber, () => {
  it.each([
    [7, 1, { step: 5 }, 10],
    [7, -1, { step: 5 }, 5],
    [10, 1, { step: 5 }, 15],
    [-7, 1, { step: 5 }, -5],
    [1, 1, { min: 1, step: 5 }, 6],
    [0.3, 1, { maxDecimals: 1, step: 0.1 }, 0.4],
    [0.7, -1, { maxDecimals: 1, step: 0.1 }, 0.6],
    // By floats, 2.1 is a hair over seven steps of 0.3.
    [2.1, -1, { maxDecimals: 1, step: 0.3 }, 1.8],
    [8, 10, { step: 1 }, 18],
  ])(
    "from %j, %j by %j is %j",
    (...[value, by, rules, next]: readonly [number, number, Steps, number]) => {
      expect(stepNumber(value, by, { maxDecimals: 0, ...rules })).toBe(next);
    },
  );

  it("never passes an end, and comes back to it from beyond", () => {
    const rules = { max: 12, maxDecimals: 0, min: 1, step: 1 };

    expect(stepNumber(12, 1, rules)).toBe(12);
    expect(stepNumber(8, 10, rules)).toBe(12);
    expect(stepNumber(1, -1, rules)).toBe(1);
    expect(stepNumber(20, 1, rules)).toBe(12);
  });

  it("starts an empty field at zero, or at the end nearest to it", () => {
    const rules = { maxDecimals: 0, step: 1 };

    expect(stepNumber(undefined, 1, rules)).toBe(0);
    expect(stepNumber(undefined, 1, { ...rules, min: 3 })).toBe(3);
    expect(stepNumber(undefined, -1, { ...rules, max: -3 })).toBe(-3);
  });
});

describe(isAtEnd, () => {
  it("holds where there is no step left that way, and nowhere in a field that is empty or has no end", () => {
    const rules = { max: 12, min: 1 };

    expect(isAtEnd(12, 1, rules)).toBe(true);
    expect(isAtEnd(12, -1, rules)).toBe(false);
    expect(isAtEnd(1, -1, rules)).toBe(true);
    expect(isAtEnd(undefined, 1, rules)).toBe(false);
    expect(isAtEnd(1e9, 1, {})).toBe(false);
  });
});
