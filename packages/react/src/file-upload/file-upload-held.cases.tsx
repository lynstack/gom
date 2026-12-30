"use client";

import { FileUpload, FileUploadItem } from "@lynstack/gom-react/file-upload";
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";
import type { RejectedFile } from "@lynstack/gom-react/file-upload";
import { XIcon } from "@lynstack/gom-react/icons/x";
import { useState } from "react";

/** The largest size that the case of files held takes, in bytes. */
const LARGEST = 20;

/** The button that removes the file `name`. */
function removeButton(name: string, onClick: () => void): ReactNode {
  return (
    <IconButton label={`Xóa ${name}`} onClick={onClick} size="sm">
      <XIcon />
    </IconButton>
  );
}

/** Files that an app holds, by name, which the tests choose, drop and remove: PDF, of 20 bytes at most. */
function FileUploadHeld(props: { readonly multiple?: boolean }): ReactNode {
  const [names, setNames] = useState<readonly string[]>([]);
  const [error, setError] = useState<string>();
  return (
    <FileUpload
      accept=".pdf"
      action="Chọn tệp"
      description="PDF, tối đa 20 byte"
      dropText="hoặc thả vào đây"
      error={error}
      label="Tệp đính kèm"
      maxSize={LARGEST}
      multiple={props.multiple}
      onFilesReject={(files: readonly RejectedFile[]) => {
        setError(
          files
            .map((one: RejectedFile) => `${one.file.name}: ${one.reason}`)
            .join(", "),
        );
      }}
      onFilesSelect={(files: readonly Readonly<File>[]) => {
        setError(undefined);
        setNames([...names, ...files.map((file: Readonly<File>) => file.name)]);
      }}
      size={names.length > 0 ? "sm" : "md"}
    >
      {names.map((name: string) => (
        <FileUploadItem
          actions={removeButton(name, () => {
            setNames(names.filter((one: string) => one !== name));
          })}
          key={name}
          name={name}
        />
      ))}
    </FileUpload>
  );
}

export { FileUploadHeld };
