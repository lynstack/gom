"use client";

import { checkIcon, copyIcon } from "@/chrome/icons.tsx";
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";
import { useCopy } from "@/code/use-copy.ts";

/** A button over a block of code, which copies the code, and says so for a moment, to the eye and to a screen reader. */
function CopyButton(props: { readonly code: string }): ReactNode {
  const { copied, copy } = useCopy("Copied the code");
  return (
    <IconButton
      className="absolute end-2 top-2 bg-card opacity-0 group-focus-within/code:opacity-100 group-hover/code:opacity-100 pointer-coarse:opacity-100"
      onClick={() => {
        copy(props.code);
      }}
      label={copied ? "Copied" : "Copy the code"}
      size="sm"
    >
      {copied ? checkIcon() : copyIcon()}
    </IconButton>
  );
}

export { CopyButton };
