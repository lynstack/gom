import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";

/** A line icon supplied by the app, 20 px. The button's `label` is its accessible name. */
function icon(path: string): ReactNode {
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
      <path d={path} />
    </svg>
  );
}

const PLUS = "M8 3v10M3 8h10";
const PENCIL = "M9.5 3.5l3 3M3 13l.5-3L11 2.5l2.5 2.5L6 12.5 3 13Z";
const DOWNLOAD = "M8 2.5v8m0 0 3-3m-3 3-3-3M3 13.5h10";
const MORE =
  "M2.5 8a.5.5 0 1 0 1 0 .5.5 0 0 0-1 0ZM7.5 8a.5.5 0 1 0 1 0 .5.5 0 0 0-1 0ZM12.5 8a.5.5 0 1 0 1 0 .5.5 0 0 0-1 0Z";
const TRASH =
  "M2.5 4.5h11M6.5 4.5V3h3v1.5M4 4.5l.6 8.5h6.8l.6-8.5M6.75 7v3.5M9.25 7v3.5";
const HEADING = "M4 3v10M12 3v10M4 8h8";
const CHECK = "M3 8.5l3.5 3.5L13 4.5";
const ALERT = "M8 2.5L14.5 13.5h-13L8 2.5ZM8 6.5v3M8 11.5h.01";

/** Each variant. The variant tells the user what the action is for, and the default is `ghost`. */
function IconButtonVariants(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <IconButton label="Add a voice" variant="primary">
        {icon(PLUS)}
      </IconButton>
      <IconButton label="Rename" variant="secondary">
        {icon(PENCIL)}
      </IconButton>
      <IconButton label="Download" variant="outline">
        {icon(DOWNLOAD)}
      </IconButton>
      <IconButton label="More options">{icon(MORE)}</IconButton>
      <IconButton label="Delete forever" variant="destructive">
        {icon(TRASH)}
      </IconButton>
      <IconButton label="Heading" variant="active">
        {icon(HEADING)}
      </IconButton>
      <IconButton label="Synced" variant="success">
        {icon(CHECK)}
      </IconButton>
      <IconButton label="Offline" variant="warning">
        {icon(ALERT)}
      </IconButton>
    </div>
  );
}

export { IconButtonVariants };
