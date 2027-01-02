"use client";

import { CopyButton } from "@lynstack/gom-react/copy-button";
import type { ReactNode } from "react";

/** Makes a link that only the server can make: your app asks its server here. */
async function createLink(): Promise<string> {
  const invite = await Promise.resolve({ code: "8f2c" });
  return `https://example.com/invite/${invite.code}`;
}

/** The text is loaded at the press: `value` returns its promise, and the button hands it to the browser at once. */
function CopyButtonLoadedFirst(): ReactNode {
  return (
    <CopyButton
      copiedLabel="Link copied"
      failedLabel="Could not copy"
      label="Copy an invite link"
      value={createLink}
      variant="primary"
    />
  );
}

export { CopyButtonLoadedFirst };
