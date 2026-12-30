"use client";

import { useEffect, useMemo } from "react";
import type { ComboboxOption } from "./combobox-option.ts";
import { warnInDevelopment } from "#src/shared/dev-warning.ts";

/** Warns in development of a value that no option had, which the combobox cannot show. */
function useValuesKnown(unknown: string): void {
  useEffect(() => {
    if (unknown !== "") {
      warnInDevelopment(
        `Gốm: a combobox has the value "${unknown}", which none of its options has had, so it shows nothing for it and a form submits nothing. Pass the option of the value among its options when it is first rendered.`,
      );
    }
  }, [unknown]);
}

/** The options that a combobox has had, by their values. */
interface Seen {
  readonly add: (options: readonly ComboboxOption[]) => void;
  readonly of: (value: string) => ComboboxOption | undefined;
}

/** A place for the options of one combobox. */
function placeForOptions(): Seen {
  const seen = new Map<string, ComboboxOption>();
  return {
    add: (options: readonly ComboboxOption[]): void => {
      for (const option of options) {
        seen.set(option.value, option);
      }
    },
    of: (value: string) => seen.get(value),
  };
}

/**
 * The selected options, in the order of `values`. An option is known by
 * its value from the first draw that has it, so that it keeps its label
 * when a search leaves it out of `options`.
 */
function useHeld(
  options: readonly ComboboxOption[],
  values: readonly string[],
): readonly ComboboxOption[] {
  const seen = useMemo(() => placeForOptions(), []);
  seen.add(options);
  const held = values.flatMap((value: string) => {
    const option = seen.of(value);
    return option === undefined ? [] : [option];
  });
  useValuesKnown(
    values.filter((value: string) => seen.of(value) === undefined).join(", "),
  );
  return held;
}

export { useHeld };
