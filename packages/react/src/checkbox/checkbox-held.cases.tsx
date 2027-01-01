"use client";

import { Checkbox, CheckboxGroup } from "@lynstack/gom-react/checkbox";
import type { CheckboxOption } from "@lynstack/gom-react/checkbox";
import type { ReactNode } from "react";
import { useState } from "react";

/** What Held takes: the words of a checkbox, or of a group, and the state it starts in. */
interface HeldProps {
  readonly busy?: boolean;
  readonly description?: ReactNode;
  readonly disabled?: boolean;
  readonly error?: ReactNode;
  /** What a checkbox shows first. Empty when left out. */
  readonly holds?: boolean | "indeterminate";
  /** The choices of a group that are checked first. None when left out. */
  readonly checks?: readonly string[];
  readonly label: ReactNode;
  /** Of a checkbox alone: its label is hidden. */
  readonly labelHidden?: boolean;
  readonly name?: string;
  /** The choices of a group. Left out, one checkbox is drawn. */
  readonly options?: readonly CheckboxOption[];
}

/**
 * A checkbox, or a group of them when it is given `options`, that an app
 * holds, as every app does: it shows what a person checks and clears.
 * The cases of Checkbox draw it.
 */
function Held(props: HeldProps): ReactNode {
  const [checked, setChecked] = useState(props.holds ?? false);
  const [value, setValue] = useState(props.checks ?? []);
  return props.options === undefined ? (
    <Checkbox
      busy={props.busy}
      checked={checked}
      description={props.description}
      disabled={props.disabled}
      error={props.error}
      label={props.label}
      labelHidden={props.labelHidden}
      name={props.name}
      onCheckedChange={setChecked}
    />
  ) : (
    <CheckboxGroup
      busy={props.busy}
      description={props.description}
      disabled={props.disabled}
      error={props.error}
      label={props.label}
      name={props.name}
      onValueChange={setValue}
      options={props.options}
      value={value}
    />
  );
}

export { Held };
