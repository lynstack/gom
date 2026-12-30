"use client";

import { FileUpload } from "@lynstack/gom-react/file-upload";
import type { ReactNode } from "react";
import type { RejectedFile } from "@lynstack/gom-react/file-upload";
import { useState } from "react";

/** One file, which takes the place of the one before: without `multiple`, a second one dropped with it is rejected. */
function FileUploadOneFile(): ReactNode {
  const [contract, setContract] = useState<string>();
  const [error, setError] = useState<string>();
  return (
    <FileUpload
      accept=".pdf"
      action={contract === undefined ? "Choose a file" : "Choose another file"}
      className="w-full max-w-md"
      description={contract ?? "One PDF"}
      dropText="or drop it here"
      error={error}
      label="Contract"
      onFilesReject={([first]: readonly RejectedFile[]) => {
        setError(
          first?.reason === "count"
            ? "Only one file can be added. The first PDF was taken."
            : `${first?.file.name} is not a PDF.`,
        );
      }}
      onFilesSelect={([file]: readonly Readonly<File>[]) => {
        setError(undefined);
        setContract(file?.name);
      }}
      size="sm"
    />
  );
}

export { FileUploadOneFile };
