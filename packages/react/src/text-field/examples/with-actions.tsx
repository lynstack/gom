"use client";

import { CopyButton } from "@lynstack/gom-react/copy-button";
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";
import { RefreshIcon } from "@lynstack/gom-react/icons/refresh";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

const CODES = ["SPRING-27", "LOTUS-27", "RIVER-27"] as const;

/** Two buttons that act on the value, in the field itself: one makes another code, and one copies it. */
function TextFieldWithActions(): ReactNode {
  const [made, setMade] = useState(0);
  const code = CODES[made % CODES.length] ?? "";
  const buttons = (
    <>
      <IconButton
        label="Make another code"
        onClick={() => {
          setMade(made + 1);
        }}
        size="sm"
      >
        <RefreshIcon />
      </IconButton>
      <CopyButton
        copiedLabel="Copied"
        failedLabel="Could not copy"
        label="Copy discount code"
        labelHidden
        size="sm"
        value={code}
      />
    </>
  );
  return (
    <div className="grid w-full max-w-80 gap-4">
      <TextField
        actions={buttons}
        label="Discount code"
        readOnly
        value={code}
      />
    </div>
  );
}

export { TextFieldWithActions };
