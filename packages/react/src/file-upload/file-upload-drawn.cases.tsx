"use client";

import { FileUpload } from "@lynstack/gom-react/file-upload";
import type { FileUploadProps } from "@lynstack/gom-react/file-upload";
import type { ReactNode } from "react";

/** What a case that shows one state does with a file, or with a press: nothing. */
function ignore(): void {
  // The state is all there is to see.
}

/** A file upload with the words of an app, and what a case gives it over them. */
function FileUploadDrawn(props: Partial<FileUploadProps>): ReactNode {
  return (
    <FileUpload
      action={props.action ?? "Chọn tệp"}
      description={props.description ?? "PDF hoặc ảnh, tối đa 20 MB mỗi tệp"}
      disabled={props.disabled}
      dropText={props.dropText ?? "hoặc thả vào đây"}
      error={props.error}
      label={props.label ?? "Tệp đính kèm"}
      labelHidden={props.labelHidden}
      multiple
      onFilesReject={ignore}
      onFilesSelect={ignore}
      size={props.size}
    >
      {props.children}
    </FileUpload>
  );
}

export { FileUploadDrawn };
