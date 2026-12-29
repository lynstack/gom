import type { ReactNode } from "react";

/** What an EyeIcon takes: its classes, and whether it is struck through. */
interface EyeIconProps {
  readonly className: string;
  /** Struck through, for the button that hides what is shown. */
  readonly struck: boolean;
}

/** An eye, or one struck through: a shape, named by the button that holds it. It shows what the button does, as its name says. */
function EyeIcon({ className, struck }: EyeIconProps): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className={className}
      data-part="indicator"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      {struck ? (
        <path d="m3 3 18 18M10.6 5.1A10.6 10.6 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.5 6.6C3.6 8.5 2 12 2 12s3.6 7 10 7a10 10 0 0 0 4.6-1.1M9.9 9.9a3 3 0 0 0 4.2 4.2" />
      ) : (
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Zm7 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z" />
      )}
    </svg>
  );
}

export { EyeIcon };
