"use client";

import type {
  ComboboxCreate,
  ComboboxOption,
  ComboboxOptionGroup,
  ComboboxSize,
} from "@lynstack/gom-react/combobox";
import { Combobox } from "@lynstack/gom-react/combobox";
import type { ReactNode } from "react";
import { useState } from "react";

/** What a combobox of the cases takes: its words, its options and its state. */
interface HeldProps {
  readonly busy?: boolean;
  readonly create?: ComboboxCreate;
  readonly description?: ReactNode;
  readonly disabled?: boolean;
  readonly error?: ReactNode;
  /** The value it holds first. None when left out. */
  readonly holds?: string;
  readonly label: ReactNode;
  readonly labelHidden?: boolean;
  readonly loadingText?: string;
  readonly name?: string;
  readonly options: readonly (ComboboxOption | ComboboxOptionGroup)[];
  readonly placeholder?: string;
  readonly size?: ComboboxSize;
}

/** What a screen reader says after a search, in Vietnamese. */
function found(count: number): string {
  return `${count} kết quả`;
}

/** A combobox that an app holds and can clear, as most apps do: it shows the choice a person makes. */
function Held(props: HeldProps): ReactNode {
  const [value, setValue] = useState(props.holds);
  return (
    <Combobox
      busy={props.busy}
      clearLabel="Xoá lựa chọn"
      create={props.create}
      description={props.description}
      disabled={props.disabled}
      emptyText="Không tìm thấy"
      error={props.error}
      label={props.label}
      labelHidden={props.labelHidden}
      loadingText={props.loadingText}
      name={props.name}
      onValueChange={setValue}
      options={props.options}
      placeholder={props.placeholder}
      size={props.size}
      resultsText={found}
      value={value}
    />
  );
}

export { Held, found };
