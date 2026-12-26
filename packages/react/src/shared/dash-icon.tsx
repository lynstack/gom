import type { ReactNode } from "react";

/** The line of a checkbox that is mixed: a shape, which its input's state names. */
function DashIcon(): ReactNode {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d="M4 8h8" />
    </svg>
  );
}

export { DashIcon };
