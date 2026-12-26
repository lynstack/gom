"use client";

import type { ReactElement, ReactNode } from "react";
import { Button } from "@lynstack/gom-react/button";
import { StatusScreen } from "@lynstack/gom-react/status-screen";
import { useState } from "react";

/** A warning sign, your own icon, 24 px. */
function warningIcon(): ReactElement {
  return (
    <svg
      className="size-6"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <path d="M12 4 21 19.5H3L12 4Z" />
      <path d="M12 10v4.5M12 17v.01" />
    </svg>
  );
}

/** A failure: what happened, what to do about it, the action that does it, and a second way forward. */
function StatusScreenFailed(): ReactNode {
  const [trying, setTrying] = useState(false);
  return (
    <StatusScreen
      actions={
        <>
          <Button
            busy={trying}
            onClick={() => {
              setTrying(true);
            }}
            variant="primary"
          >
            Try again
          </Button>
          <Button variant="secondary">Write a note</Button>
        </>
      }
      description="The connection was lost. Check your network, then try again."
      icon={warningIcon()}
      title="Couldn't load this note"
      variant="destructive"
    />
  );
}

export { StatusScreenFailed };
