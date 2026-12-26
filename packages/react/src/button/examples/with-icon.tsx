import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

/** An icon your app supplies: 16 px, and hidden from screen readers, because the text is the accessible name. */
function ButtonWithIcon(): ReactNode {
  return (
    <Button>
      <svg
        aria-hidden="true"
        className="size-4 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 16 16"
      >
        <path d="M8 2.5v8m0 0 3-3m-3 3-3-3M3 13.5h10" />
      </svg>
      Download
    </Button>
  );
}

export { ButtonWithIcon };
