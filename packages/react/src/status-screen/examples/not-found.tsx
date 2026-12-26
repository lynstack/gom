import type { ReactElement, ReactNode } from "react";
import { StatusScreen } from "@lynstack/gom-react/status-screen";
import { buttonRecipe } from "@lynstack/gom-react/button";

/** A broken link, your own icon, 24 px. */
function cutLinkIcon(): ReactElement {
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
      <path d="M9.5 6.5 11 5a4.25 4.25 0 0 1 6 6l-1.5 1.5" />
      <path d="M14.5 17.5 13 19a4.25 4.25 0 0 1-6-6l1.5-1.5" />
      <path d="m4.5 4.5 15 15" />
    </svg>
  );
}

/** A page that was not found: what happened, and a link styled as a button that leads forward. */
function StatusScreenNotFound(): ReactNode {
  return (
    <StatusScreen
      actions={
        <a className={buttonRecipe({ variant: "primary" })} href="#usage">
          Write a note
        </a>
      }
      description="This address leads to no note. Check the link, or start a new one."
      icon={cutLinkIcon()}
      title="Nothing here"
    />
  );
}

export { StatusScreenNotFound };
