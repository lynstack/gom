"use client";

import type { ReactNode } from "react";
import { Slider } from "@lynstack/gom-react/slider";
import { useState } from "react";

/** The volume at first, in percent. */
const OPENS_AT = 60;

/** A volume from 0 to 100, the default range, with a description under the label. */
function SliderWithDescription(): ReactNode {
  const [volume, setVolume] = useState(OPENS_AT);
  return (
    <Slider
      className="w-full max-w-80"
      description="For the voice only. The volume of your device stays the same."
      label="Volume"
      onValueChange={setVolume}
      value={volume}
      valueText={`${volume}%`}
    />
  );
}

export { SliderWithDescription };
