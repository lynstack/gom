/**
 * Which control of a group the keyboard reaches first, and what that
 * control wears for the app: a group has one `ref` and one `id`, and
 * they go to the native input that an app moves the focus to.
 */
import type { Ref } from "react";

/**
 * What the input that Tab reaches wears for the app, of its group: the
 * group's `ref`, and its `id`.
 */
interface Reached {
  readonly id: string;
  readonly ref: Ref<HTMLInputElement> | undefined;
}

/** A choice of a group, as far as the keyboard goes. */
interface Reachable {
  readonly disabled?: boolean | undefined;
}

/** A choice of a group of radio buttons, as far as its value goes. */
interface Valued {
  readonly value: string;
}

/**
 * The first of `options` that can take the focus: the first that is not
 * disabled, or the first of all when every one is. It is where Tab
 * enters a group of checkboxes, and a group of radio buttons of which
 * none holds.
 */
function firstReached<Option extends Reachable>(
  options: readonly Option[],
): Option | undefined {
  return (
    options.find((option: Option) => option.disabled !== true) ?? options[0]
  );
}

/**
 * The one of `options` whose radio button Tab reaches, the one stop of
 * its group: the choice that holds `value`, unless it is disabled, else
 * the first that can take the focus.
 */
function radioReached<Option extends Reachable & Valued>(
  options: readonly Option[],
  value: string | undefined,
): Option | undefined {
  return (
    options.find(
      (option: Option) => option.value === value && option.disabled !== true,
    ) ?? firstReached(options)
  );
}

export { firstReached, radioReached };
export type { Reached };
