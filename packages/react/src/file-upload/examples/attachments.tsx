"use client";

import { FileUpload, FileUploadItem } from "@lynstack/gom-react/file-upload";
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";
import type { RejectedFile } from "@lynstack/gom-react/file-upload";
import { XIcon } from "@lynstack/gom-react/icons/x";
import { useState } from "react";

/** The largest size of a file: 20 MB. */
const LARGEST = 20_000_000;

/** What the user reads for each reason. */
const REASONS: Readonly<Record<RejectedFile["reason"], string>> = {
  count: "Add one file at a time",
  folder: "Folders can't be added",
  size: "Larger than 20 MB",
  type: "Not a PDF or an image",
};

const SIZE = new Intl.NumberFormat("en", {
  maximumFractionDigits: 1,
  notation: "compact",
  style: "unit",
  unit: "byte",
  unitDisplay: "narrow",
});

/** A file that the app holds, with an id that tells it from another of its name. */
interface Attachment {
  readonly file: Readonly<File>;
  readonly id: string;
}

/** `files` as the app holds them. */
function attachmentsOf(
  files: readonly Readonly<File>[],
): readonly Attachment[] {
  return files.map((file: Readonly<File>) => ({
    file,
    id: crypto.randomUUID(),
  }));
}

/** What the user reads of the files that were not taken: the name of each, and why. */
function explain(rejected: readonly RejectedFile[]): string {
  return rejected
    .map(({ file, reason }: RejectedFile) => `${file.name}: ${REASONS[reason]}`)
    .join(". ");
}

/** The button that removes the file `name`. */
function removeButton(name: string, onClick: () => void): ReactNode {
  return (
    <IconButton label={`Remove ${name}`} onClick={onClick} size="sm">
      <XIcon />
    </IconButton>
  );
}

/** Files that the app keeps in state. A real app starts an upload in `onFilesSelect`. */
function FileUploadAttachments(): ReactNode {
  const [files, setFiles] = useState<readonly Attachment[]>([]);
  const [error, setError] = useState<string>();

  return (
    <FileUpload
      accept=".pdf,image/*"
      action={files.length > 0 ? "Add files" : "Choose files"}
      className="w-full max-w-md"
      description="PDF or images, up to 20 MB each"
      dropText="or drop them here"
      error={error}
      label="Attachments"
      maxSize={LARGEST}
      multiple
      onFilesReject={(rejected: readonly RejectedFile[]) => {
        setError(explain(rejected));
      }}
      onFilesSelect={(added: readonly Readonly<File>[]) => {
        setError(undefined);
        setFiles([...files, ...attachmentsOf(added)]);
      }}
      size={files.length > 0 ? "sm" : "md"}
    >
      {files.map(({ file, id }: Attachment) => (
        <FileUploadItem
          actions={removeButton(file.name, () => {
            setFiles(files.filter((one: Attachment) => one.id !== id));
          })}
          detail={SIZE.format(file.size)}
          key={id}
          name={file.name}
        />
      ))}
    </FileUpload>
  );
}

export { FileUploadAttachments };
