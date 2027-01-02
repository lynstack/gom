"use client";

import { LinkIcon } from "@lynstack/gom-react/icons/link";
import { NumberField } from "@lynstack/gom-react/number-field";
import type { ReactNode } from "react";

/** What a control on the stage does with a change, which none of them gets: nothing. */
function ignore(): void {
  // The stage is inert.
}

/** The weight on the stage, in kg. */
const WEIGHT = 45;

/** A number field with every part that it can show, as it is once its number is over the most. */
function CompleteNumberField(): ReactNode {
  return (
    <NumberField
      className="max-w-80"
      decrementLabel="Less"
      description="With its box."
      error="The heaviest parcel is 30 kg."
      icon={<LinkIcon />}
      incrementLabel="More"
      invalidText={() => ""}
      label="Weight"
      locale="en-US"
      onValueChange={ignore}
      prefix="about"
      suffix="kg"
      value={WEIGHT}
    />
  );
}

export { CompleteNumberField };
