import type { NumberRules } from "./read-number.ts";

/** What a step is taken by. */
interface StepRules extends Pick<NumberRules, "max" | "maxDecimals" | "min"> {
  /** The distance of one step. */
  readonly step: number;
}

/** What a division of decimals may miss a whole number by: `0.3 / 0.1` is a little less than 3. */
const MISS = 1e-9;

/** `value` held within the ends of `rules`. */
function within(value: number, rules: StepRules): number {
  const { max = Infinity, min = -Infinity } = rules;
  return Math.min(Math.max(value, min), max);
}

/**
 * The number that is `by` steps from `value`, up or down. The steps are
 * counted from the smallest number, or from zero where there is none: one
 * up from 7 by fives is 10, and one down is 5. It never passes an end. A
 * field that is empty starts at zero, or at the end nearest to it.
 */
function stepNumber(
  value: number | undefined,
  by: number,
  rules: StepRules,
): number {
  if (value === undefined) {
    return within(0, rules);
  }
  const { maxDecimals, min: from = 0, step } = rules;
  const steps = (value - from) / step;
  const whole = by > 0 ? Math.floor(steps + MISS) : Math.ceil(steps - MISS);
  const next = within(from + (whole + by) * step, rules);
  return Number(next.toFixed(maxDecimals));
}

/** Whether a number of `value` has no step left: up for a positive `by`, down for a negative one. */
function isAtEnd(
  value: number | undefined,
  by: number,
  rules: Pick<StepRules, "max" | "min">,
): boolean {
  if (value === undefined) {
    return false;
  }
  const { max = Infinity, min = -Infinity } = rules;
  return by > 0 ? value >= max : value <= min;
}

export { isAtEnd, stepNumber };
export type { StepRules };
