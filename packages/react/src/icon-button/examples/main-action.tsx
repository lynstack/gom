import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";

/** A check icon, supplied by the app, 20 px. */
function checkIcon(): ReactNode {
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
      <path d="m3.5 8.5 3 3 6-7" />
    </svg>
  );
}

/** The main action of a view as an icon only, which a view should avoid: the user must guess what the check does. */
function IconButtonMainAction(): ReactNode {
  return (
    <IconButton label="Save changes" variant="primary">
      {checkIcon()}
    </IconButton>
  );
}

export { IconButtonMainAction };
