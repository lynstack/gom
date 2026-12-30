"use client";

import { FileUpload, FileUploadItem } from "@lynstack/gom-react/file-upload";
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";
import { RefreshIcon } from "@lynstack/gom-react/icons/refresh";
import { XIcon } from "@lynstack/gom-react/icons/x";

/** What this example does with a file, or with a press: nothing. */
function ignore(): void {
  // A real app uploads the files, cancels, tries again.
}

/** A button of a file, named for what it does and for the file. */
function action(label: string, icon: ReactNode): ReactNode {
  return (
    <IconButton label={label} onClick={ignore} size="sm">
      {icon}
    </IconButton>
  );
}

/** What the user can do with a file that failed. */
const AFTER_A_FAILURE: ReactNode = (
  <>
    {action("Retry interview.m4a", <RefreshIcon />)}
    {action("Remove interview.m4a", <XIcon />)}
  </>
);

/** A file while it is uploaded, one that is, and one that failed. */
function FileUploadFiles(): ReactNode {
  return (
    <FileUpload
      action="Add files"
      className="w-full max-w-md"
      description="Up to 20 MB each"
      dropText="or drop them here"
      error="1 file was not uploaded."
      label="Attachments"
      multiple
      onFilesReject={ignore}
      onFilesSelect={ignore}
      size="sm"
    >
      <FileUploadItem
        actions={action("Cancel report.pdf", <XIcon />)}
        detail="62%"
        name="report.pdf"
        progress={62}
      />
      <FileUploadItem
        actions={action("Remove minutes.docx", <XIcon />)}
        detail="Uploaded, 840 KB"
        done
        name="minutes.docx"
      />
      <FileUploadItem
        actions={AFTER_A_FAILURE}
        error="Connection lost"
        name="interview.m4a"
      />
    </FileUpload>
  );
}

export { FileUploadFiles };
