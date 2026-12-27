"use client";

import { Button, buttonRecipe } from "@lynstack/gom-react/button";
import Link from "next/link";
import type { ReactNode } from "react";
import { StatusScreen } from "@lynstack/gom-react/status-screen";
import { failedIcon } from "@/chrome/icons.tsx";
import { useTheme } from "@/theme/use-theme.ts";

/** What Next.js hands the screen of a page that failed: what was thrown, and what draws the page again. */
interface ErrorScreenProps {
  readonly error: unknown;
  readonly retry: () => void;
}

/**
 * What stands in the place of a page that failed while it was drawn:
 * what happened, the button that draws it again, and the way back to the
 * first page, in the theme of the address.
 */
function ErrorScreen(props: ErrorScreenProps): ReactNode {
  const theme = useTheme();
  const actions = (
    <>
      <Button
        onClick={() => {
          props.retry();
        }}
        variant="primary"
      >
        Try again
      </Button>
      <Link
        className={buttonRecipe({ variant: "secondary" })}
        href={`/${theme}`}
      >
        Go to the first page
      </Link>
    </>
  );
  return (
    <main className="flex flex-1 flex-col">
      <StatusScreen
        actions={actions}
        description="Something went wrong while this page was drawn. Try again, or start from the first page."
        icon={failedIcon()}
        title="This page failed"
        variant="destructive"
      />
    </main>
  );
}

export { ErrorScreen };
export type { ErrorScreenProps };
