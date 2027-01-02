import { CopyButton } from "@lynstack/gom-react/copy-button";
import { LinkIcon } from "@lynstack/gom-react/icons/link";
import type { ReactNode } from "react";

const LINK = "https://example.com/orders/1024";

/** A button with its label, and one that shows its icon alone. Each says on itself that it copied. */
function CopyButtonALink(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <CopyButton
        copiedLabel="Copied"
        failedLabel="Could not copy"
        icon={<LinkIcon />}
        label="Copy link"
        value={LINK}
      />
      <CopyButton
        copiedLabel="Copied"
        failedLabel="Could not copy"
        label="Copy order number"
        labelHidden
        value="1024"
      />
    </div>
  );
}

export { CopyButtonALink };
