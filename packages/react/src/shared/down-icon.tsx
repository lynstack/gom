import type { ReactNode } from "react";

/** What a DownIcon takes, when it is a part of its own. */
interface DownIconProps {
  /** Its classes, which size it. Left out where what holds it does. */
  readonly className?: string | undefined;
  /** The name of the part that it is, left out where what holds it has the name. */
  readonly "data-part"?: string | undefined;
}

/** The arrow of a button that opens something under it: a shape, which the button names. */
function DownIcon(props: DownIconProps): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className={props.className}
      data-part={props["data-part"]}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}

export { DownIcon };
