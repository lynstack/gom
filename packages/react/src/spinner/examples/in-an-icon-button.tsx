"use client";

import { Button } from "@lynstack/gom-react/button";
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";
import { Spinner } from "@lynstack/gom-react/spinner";
import { useState } from "react";

/** A download arrow, your own icon: 20 px, the size of the spinner that replaces it. */
function downloadIcon(): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d="M8 2.5v8m0 0 3-3m-3 3-3-3M3 13.5h10" />
    </svg>
  );
}

/** The spinner is the size of the icon it replaces, and the button's accessible name says what is loading. */
function SpinnerInAnIconButton(): ReactNode {
  const [downloading, setDownloading] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <IconButton
        busy={downloading}
        label={downloading ? "Downloading…" : "Download"}
        onClick={() => {
          setDownloading(true);
        }}
        variant="outline"
      >
        {downloading ? <Spinner size="lg" /> : downloadIcon()}
      </IconButton>
      <Button
        disabled={!downloading}
        onClick={() => {
          setDownloading(false);
        }}
      >
        Stop
      </Button>
    </div>
  );
}

export { SpinnerInAnIconButton };
