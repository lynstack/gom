"use client";

import { useCallback, useEffect, useRef } from "react";
import { Select as ArkSelect } from "@ark-ui/react/select";
import type { ReactNode } from "react";

/** The index that a native `<select>` has while none of its options is selected. */
const NONE = -1;

/**
 * The native `<select>` of a Select, visually hidden and hidden from
 * screen readers, which holds the value for a form: Ark UI draws it,
 * with an `<option>` for each option, and selects the one whose value
 * is the select's.
 *
 * A form that is reset selects again each `<option>` that is selected by
 * default, which is the one the select was first rendered with, or the
 * first `<option>` when there is none: the form would then submit
 * another value than the one the select shows. So after each render, and
 * once a reset is over, the native `<select>` is put in step with the
 * select.
 */
function SelectHidden(props: {
  /** The `value` of the selected option, or nothing while there is none. */
  readonly selected: string | undefined;
}): ReactNode {
  const { selected } = props;
  const hidden = useRef<HTMLSelectElement>(null);
  const latest = useRef(selected);
  // Selects the option whose value is the select's, or none: a browser
  // selects the first option of a native select that is left with none.
  const keep = useCallback((): void => {
    for (const option of hidden.current?.options ?? []) {
      option.selected = option.value === latest.current;
    }
    if (hidden.current !== null && latest.current === undefined) {
      hidden.current.selectedIndex = NONE;
    }
  }, []);
  useEffect(() => {
    latest.current = selected;
    keep();
  });
  useEffect(() => {
    const form = hidden.current?.form;
    // The browser resets its controls after it has told of the reset.
    const afterReset = (): void => {
      setTimeout(keep, 0);
    };
    form?.addEventListener("reset", afterReset);
    return (): void => {
      form?.removeEventListener("reset", afterReset);
    };
  }, [keep]);
  return <ArkSelect.HiddenSelect ref={hidden} />;
}

export { SelectHidden };
