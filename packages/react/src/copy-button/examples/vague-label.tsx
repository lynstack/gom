import { CopyButton } from "@lynstack/gom-react/copy-button";
import type { ReactNode } from "react";

const ROWS = [
  ["Order number", "1024"],
  ["Tracking number", "VN-88-2041"],
] as const;

/** What not to do: two buttons with one name, which a screen reader cannot tell apart. */
function CopyButtonVagueLabel(): ReactNode {
  return (
    <div className="grid w-full max-w-80 gap-2 text-sm">
      {ROWS.map(([name, value]) => (
        <div className="flex items-center justify-between gap-3" key={name}>
          <span>
            {name}: {value}
          </span>
          <CopyButton
            copiedLabel="Copied"
            failedLabel="Could not copy"
            label="Copy"
            labelHidden
            size="sm"
            value={value}
          />
        </div>
      ))}
    </div>
  );
}

export { CopyButtonVagueLabel };
