"use client";

import { Button } from "@lynstack/gom-react/button";
import { ProgressBar } from "@lynstack/gom-react/progress-bar";
import type { ReactNode } from "react";
import { useState } from "react";

/** How much is done before the press and after it. */
const BEFORE = 20;
const AFTER = 80;

/** A bar that a press takes from a fifth to four fifths, for the test of how it moves. */
function ProgressBarChanging(): ReactNode {
  const [value, setValue] = useState(BEFORE);
  return (
    <div className="grid w-full max-w-80 gap-3 text-sm">
      Đã nhập {value}%
      <ProgressBar label="Nhập ghi chú" value={value} />
      <Button
        className="justify-self-start"
        onClick={() => {
          setValue(AFTER);
        }}
      >
        Nhập tiếp
      </Button>
    </div>
  );
}

export { ProgressBarChanging };
