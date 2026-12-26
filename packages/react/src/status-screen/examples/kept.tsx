import type { ReactElement, ReactNode } from "react";
import { Button } from "@lynstack/gom-react/button";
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

/** Content your app preserved for the user, rendered below the actions: the text they had typed, in your own card. */
function StatusScreenKept(): ReactNode {
  return (
    <StatusScreen
      actions={
        <>
          <Button variant="primary">Copy my words</Button>
          <Button variant="secondary">Try again</Button>
        </>
      }
      description="Your words are safe: they are below, as you left them."
      icon={warningIcon()}
      title="Couldn't show this note"
      variant="destructive"
    >
      <section className="rounded-2xl border border-border bg-card px-4 py-3 text-card-foreground">
        <h2 className="text-xs/4.5 font-medium text-muted-foreground">
          Your words
        </h2>
        <p className="mt-1 text-sm/6">
          Meet at the corner cafe at 8 on Saturday. Bring the drawings.
        </p>
      </section>
    </StatusScreen>
  );
}

export { StatusScreenKept };
