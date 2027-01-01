"use client";

import type {
  SelectOption,
  SelectOptionGroup,
  SelectSize,
} from "@lynstack/gom-react/select";
import type { ReactNode } from "react";
import { Select } from "@lynstack/gom-react/select";
import { useState } from "react";

/** A select that an app holds, as every app does: it shows the choice a person makes. */
function Held(props: {
  readonly description?: ReactNode;
  readonly disabled?: boolean;
  readonly error?: ReactNode;
  readonly holds?: string;
  readonly label: ReactNode;
  readonly labelHidden?: boolean;
  readonly name?: string;
  readonly options: readonly (SelectOption | SelectOptionGroup)[];
  readonly placeholder?: string;
  readonly size?: SelectSize;
}): ReactNode {
  const [value, setValue] = useState(props.holds);
  return (
    <Select
      description={props.description}
      disabled={props.disabled}
      error={props.error}
      label={props.label}
      labelHidden={props.labelHidden}
      name={props.name}
      onValueChange={setValue}
      options={props.options}
      placeholder={props.placeholder}
      size={props.size}
      value={value}
    />
  );
}

export { Held };
