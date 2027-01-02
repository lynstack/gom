"use client";

import { NumberField } from "@lynstack/gom-react/number-field";
import type { NumberProblem } from "@lynstack/gom-react/number-field";
import type { ReactNode } from "react";
import { useState } from "react";

/** A message for each thing that may be wrong with what is typed. */
const MESSAGES: Record<NumberProblem, string> = {
  decimals: "Enter at most 2 decimals.",
  max: "The highest price is $10,000.",
  min: "The price can’t be negative.",
  "not-a-number": "Enter a number, such as 24.50.",
};

/** The price at first. */
const PRICE = 1250;

/** An amount of money. The app holds a number, or `undefined` while there is no valid one. */
function NumberFieldPrice(): ReactNode {
  const [price, setPrice] = useState<number | undefined>(PRICE);
  return (
    <div className="grid w-full max-w-80 gap-4">
      <NumberField
        description="Before tax."
        invalidText={(problem) => MESSAGES[problem]}
        label="Price"
        locale="en-US"
        max={10_000}
        maxDecimals={2}
        min={0}
        onValueChange={setPrice}
        prefix="$"
        value={price}
      />
    </div>
  );
}

export { NumberFieldPrice };
