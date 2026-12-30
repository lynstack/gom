"use client";

import { FileUpload } from "@lynstack/gom-react/file-upload";
import type { ReactNode } from "react";

/** What this example does with a file: nothing. */
function ignore(): void {
  // The example shows its words alone.
}

/** An upload whose words an app should avoid: no limit beforehand, and an error that names neither the file nor the reason. */
function FileUploadVagueError(): ReactNode {
  return (
    <FileUpload
      action="Choose a file"
      className="w-full max-w-md"
      error="Invalid file."
      label="Contract"
      onFilesReject={ignore}
      onFilesSelect={ignore}
      size="sm"
    />
  );
}

export { FileUploadVagueError };
