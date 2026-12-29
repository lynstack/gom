import { ProgressBar } from "@lynstack/gom-react/progress-bar";
import type { ReactNode } from "react";

/** An upload: the text above the bar says what is in progress, and how far it is. */
function ProgressBarUploading(): ReactNode {
  return (
    <div className="grid w-full max-w-80 gap-1.5 text-sm">
      <div className="flex justify-between gap-3">
        <span className="truncate">report-december.pdf</span>
        <span className="shrink-0 text-muted-foreground tabular-nums">62%</span>
      </div>
      <ProgressBar label="Uploading report-december.pdf" value={62} />
    </div>
  );
}

export { ProgressBarUploading };
