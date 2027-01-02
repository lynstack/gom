import { CopyButton } from "@lynstack/gom-react/copy-button";
import { LinkIcon } from "@lynstack/gom-react/icons/link";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";

/** A text field with every part that it can show. */
function CompleteTextField(): ReactNode {
  const copies = (
    <CopyButton
      copiedLabel="Copied"
      failedLabel="Could not copy"
      label="Copy name"
      labelHidden
      size="sm"
      value="@lotus.vn"
    />
  );
  return (
    <TextField
      actions={copies}
      className="max-w-80"
      defaultValue="lotus"
      description="Where people find your shop."
      error="Another shop has this name."
      icon={<LinkIcon />}
      label="Shop name"
      prefix="@"
      suffix=".vn"
    />
  );
}

export { CompleteTextField };
