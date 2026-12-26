import type { ReactElement, ReactNode } from "react";
import { StatusScreen } from "@lynstack/gom-react/status-screen";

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

/** What not to do: a screen that says only that something went wrong. The user learns nothing, and has no way forward. */
function StatusScreenDeadEnd(): ReactNode {
  return (
    <StatusScreen
      icon={warningIcon()}
      title="Something went wrong"
      variant="destructive"
    />
  );
}

export { StatusScreenDeadEnd };
