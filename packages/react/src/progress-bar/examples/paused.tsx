"use client";

import { Button } from "@lynstack/gom-react/button";
import { ProgressBar } from "@lynstack/gom-react/progress-bar";
import type { ReactNode } from "react";
import { useState } from "react";

/** An upload that the user can hold: the bar turns neutral, and the text says that it is paused. */
function ProgressBarPaused(): ReactNode {
  const [paused, setPaused] = useState(true);
  return (
    <div className="grid w-full max-w-80 gap-3 text-sm">
      <div className="grid gap-1.5">
        <span className="tabular-nums">
          {paused ? "Paused at 35%" : "Uploading, 35%"}
        </span>
        <ProgressBar
          label="Uploading meeting.mp4"
          value={35}
          variant={paused ? "neutral" : "primary"}
        />
      </div>
      <Button
        className="justify-self-start"
        onClick={() => {
          setPaused(!paused);
        }}
        size="sm"
      >
        {paused ? "Resume" : "Pause"}
      </Button>
    </div>
  );
}

export { ProgressBarPaused };
