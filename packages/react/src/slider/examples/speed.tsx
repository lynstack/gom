"use client";

import type { ReactNode } from "react";
import { Slider } from "@lynstack/gom-react/slider";
import { useState } from "react";

/** The speed at first. */
const OPENS_AT = 1.15;

/** The reading speed: the app keeps `value` in state, and writes it with its unit in `valueText`. */
function SliderSpeed(): ReactNode {
  const [speed, setSpeed] = useState(OPENS_AT);
  return (
    <Slider
      className="w-full max-w-80"
      label="Reading speed"
      max={2}
      min={0.5}
      onValueChange={setSpeed}
      step={0.05}
      value={speed}
      valueText={`${speed}×`}
    />
  );
}

export { SliderSpeed };
