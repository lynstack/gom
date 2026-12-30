"use client";

import { FileUploadButton } from "@lynstack/gom-react/file-upload";
import { PaperclipIcon } from "@lynstack/gom-react/icons/paperclip";
import type { ReactNode } from "react";
import type { RejectedFile } from "@lynstack/gom-react/file-upload";
import { useState } from "react";

/** The largest size of a file: 5 MB. */
const LARGEST = 5_000_000;

/** A button in a row of tools, with what was attached beside it. */
function FileUploadFromButton(): ReactNode {
  const [status, setStatus] = useState("Up to 5 MB each");
  return (
    <div className="flex flex-wrap items-center gap-3 text-sm">
      <FileUploadButton
        maxSize={LARGEST}
        multiple
        onFilesReject={(files: readonly RejectedFile[]) => {
          setStatus(`Larger than 5 MB: ${files[0]?.file.name}`);
        }}
        onFilesSelect={(files: readonly Readonly<File>[]) => {
          setStatus(`Attached: ${files.length}`);
        }}
        size="sm"
      >
        <PaperclipIcon className="shrink-0" />
        Attach
      </FileUploadButton>
      <output className="min-w-0 wrap-anywhere text-muted-foreground">
        {status}
      </output>
    </div>
  );
}

export { FileUploadFromButton };
