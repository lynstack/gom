import type { ReactNode } from "react";

/** What a CloseIcon takes: its classes, which size it, and the name of the part that it is, `icon` when left out. */
interface CloseIconProps {
  readonly className: string;
  readonly "data-part"?: string | undefined;
}

/**
 * The cross in a button that closes: a shape, named by the button that
 * holds it. It is drawn on 20 px, and its line stays 1.5 px wide at the
 * size its classes give it.
 */
function CloseIcon(props: CloseIconProps): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className={props.className}
      data-part={props["data-part"] ?? "icon"}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
      viewBox="0 0 20 20"
    >
      <path d="m5.5 5.5 9 9m0-9-9 9" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export { CloseIcon };
