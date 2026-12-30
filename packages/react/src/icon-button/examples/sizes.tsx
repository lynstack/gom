import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";

/** A download icon, supplied by the app, at the size its button needs. */
function downloadIcon(size: "size-3.5" | "size-4" | "size-5"): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className={size}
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

/** The five sizes: squares of 28, 32, 36, 40 and 48 px, with an icon of 14, 16, 16, 20 and 20 px. */
function IconButtonSizes(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <IconButton label="Download" size="xs" variant="outline">
        {downloadIcon("size-3.5")}
      </IconButton>
      <IconButton label="Download" size="sm" variant="outline">
        {downloadIcon("size-4")}
      </IconButton>
      <IconButton label="Download" size="compact" variant="outline">
        {downloadIcon("size-4")}
      </IconButton>
      <IconButton label="Download" size="md" variant="outline">
        {downloadIcon("size-5")}
      </IconButton>
      <IconButton label="Download" size="lg" variant="outline">
        {downloadIcon("size-5")}
      </IconButton>
    </div>
  );
}

export { IconButtonSizes };
