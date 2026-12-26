import type { ReactNode } from "react";
import { Spinner } from "@lynstack/gom-react/spinner";

/** What not to do: a spinner with no text. Nothing says what is loading, on screen or to a screen reader. */
function SpinnerAlone(): ReactNode {
  return <Spinner size="lg" />;
}

export { SpinnerAlone };
