import type { ReactNode } from "react";
import { Spinner } from "@lynstack/gom-react/spinner";

/** A spinner before the text that says what is loading. It takes the color of that text. */
function SpinnerBesideAWord(): ReactNode {
  return (
    <p className="flex items-center gap-2 text-sm text-muted-foreground">
      <Spinner />
      Saving…
    </p>
  );
}

export { SpinnerBesideAWord };
