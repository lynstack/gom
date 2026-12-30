"use client";

import type { ReactNode } from "react";
import { Slider } from "@lynstack/gom-react/slider";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

/** The volume at first, in percent. */
const OPENS_AT = 40;

/** A slider that has nothing to set until the switch above it is on. */
function SliderDisabled(): ReactNode {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(OPENS_AT);
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Switch
        checked={playing}
        label="Background music"
        onCheckedChange={setPlaying}
      />
      <Slider
        disabled={!playing}
        label="Music volume"
        onValueChange={setVolume}
        value={volume}
        valueText={`${volume}%`}
      />
    </div>
  );
}

export { SliderDisabled };
