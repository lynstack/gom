"use client";

import type {
  ComboboxOption,
  ComboboxSize,
} from "@lynstack/gom-react/combobox";
import { MultiCombobox } from "@lynstack/gom-react/combobox";
import type { ReactNode } from "react";
import { found } from "./combobox-held.cases.tsx";
import { useState } from "react";

/** What a combobox of several values takes in the cases: its words, its options and its state. */
interface HeldSeveralProps {
  readonly busy?: boolean;
  readonly disabled?: boolean;
  /** The values it holds first. None when left out. */
  readonly holds?: readonly string[];
  readonly label: ReactNode;
  readonly name?: string;
  readonly options: readonly ComboboxOption[];
  readonly placeholder?: string;
  readonly size?: ComboboxSize;
}

/** The name of the button that removes an option, in Vietnamese. */
function removing(label: string): string {
  return `Bỏ ${label}`;
}

/** A combobox of several values that an app holds, which can be cleared at once. */
function HeldSeveral(props: HeldSeveralProps): ReactNode {
  const [value, setValue] = useState(props.holds ?? []);
  return (
    <MultiCombobox
      busy={props.busy}
      clearLabel="Xoá hết"
      disabled={props.disabled}
      emptyText="Không tìm thấy"
      label={props.label}
      name={props.name}
      onValueChange={setValue}
      options={props.options}
      placeholder={props.placeholder}
      size={props.size}
      removeLabel={removing}
      resultsText={found}
      value={value}
    />
  );
}

export { HeldSeveral };
