import { CopyButton } from "@lynstack/gom-react/copy-button";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";

const LINK = "https://example.com/orders/1024";

/** A value to read and copy: a read-only text field, with the button in it. The button is 32 px, `sm`, in a field of 40 px. */
function CopyButtonInAField(): ReactNode {
  return (
    <div className="grid w-full max-w-80 gap-4">
      <TextField
        actions={
          <CopyButton
            copiedLabel="Copied"
            failedLabel="Could not copy"
            label="Copy share link"
            labelHidden
            size="sm"
            value={LINK}
          />
        }
        description="Anyone with the link can see the order."
        label="Share link"
        readOnly
        value={LINK}
      />
    </div>
  );
}

export { CopyButtonInAField };
