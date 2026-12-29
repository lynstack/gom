import { ProgressBar } from "@lynstack/gom-react/progress-bar";
import type { ReactNode } from "react";

/** Not to do: a bar with no text beside it. Nobody who sees it knows what is in progress. */
function ProgressBarAlone(): ReactNode {
  return (
    <ProgressBar
      className="w-full max-w-80"
      label="Uploading report-december.pdf"
      value={62}
    />
  );
}

export { ProgressBarAlone };
