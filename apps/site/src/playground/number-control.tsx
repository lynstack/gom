"use client";

import { NumberField } from "@lynstack/gom-react/number-field";
import type { ReactNode } from "react";
import { useState } from "react";

/** The most decimals that a control takes: what a step of 0.05 needs. */
const DECIMALS = 2;

/** What the control of a number takes. */
interface NumberControlProps {
  /** The name of the prop that it sets. */
  readonly label: string;
  /** Called with each valid number. */
  readonly onValueChange: (value: number) => void;
  readonly value: number;
}

/**
 * The control of a playground for a prop that is a number. While it is
 * empty, or what is typed is no number, the component keeps the last one
 * it had, and the control stays as it was typed.
 */
function NumberControl(props: NumberControlProps): ReactNode {
  const { label, onValueChange, value } = props;
  // The number that the field was emptied of: once the component sets
  // another, the field shows that one.
  const [emptied, setEmptied] = useState<number>();
  return (
    <NumberField
      decrementLabel={`Less ${label}`}
      incrementLabel={`More ${label}`}
      invalidText={() => "Enter a number from 0, with at most 2 decimals."}
      label={label}
      locale="en-US"
      maxDecimals={DECIMALS}
      min={0}
      onValueChange={(next: number | undefined) => {
        setEmptied(next === undefined ? value : undefined);
        if (next !== undefined) {
          onValueChange(next);
        }
      }}
      value={emptied === value ? undefined : value}
    />
  );
}

export { NumberControl };
