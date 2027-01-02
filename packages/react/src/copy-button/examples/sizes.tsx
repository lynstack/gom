import { CopyButton } from "@lynstack/gom-react/copy-button";
import type { CopyButtonSize } from "@lynstack/gom-react/copy-button";
import type { ReactNode } from "react";

const SIZES: readonly CopyButtonSize[] = ["xs", "sm", "compact", "md", "lg"];

/** The five sizes, those of a button and of an icon button: 28, 32, 36, 40 and 48 px. */
function CopyButtonSizes(): ReactNode {
  return (
    <div className="grid gap-3">
      {SIZES.map((size) => (
        <div className="flex items-center gap-3" key={size}>
          <CopyButton
            copiedLabel="Copied"
            failedLabel="Could not copy"
            label="Copy code"
            labelHidden
            size={size}
            value="GOM-2027"
            variant="outline"
          />
          <CopyButton
            copiedLabel="Copied"
            failedLabel="Could not copy"
            label="Copy code"
            size={size}
            value="GOM-2027"
            variant="outline"
          />
        </div>
      ))}
    </div>
  );
}

export { CopyButtonSizes };
