"use client";

import { FileUpload } from "@lynstack/gom-react/file-upload";
import type { FileUploadSize } from "@lynstack/gom-react/file-upload";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { wordsOf } from "@/playground/words-of.ts";

/** The props of a file upload that its playground sets. */
type Shown = Readonly<{
  action: string;
  description: string;
  disabled: boolean;
  dropText: string;
  error: string;
  label: string;
  labelHidden: boolean;
  multiple: boolean;
  size: FileUploadSize;
}>;

const OPENS: Shown = {
  action: "Choose files",
  description: "PDF or images, up to 20 MB each",
  disabled: false,
  dropText: "or drop them here",
  error: "",
  label: "Attachments",
  labelHidden: false,
  multiple: true,
  size: "md",
};

function take(): void {
  // An app starts the upload here. The playground keeps no file.
}

function preview(props: PreviewProps<Shown>): ReactNode {
  const { shown } = props;
  return (
    <FileUpload
      action={shown.action}
      className="w-full max-w-md"
      description={wordsOf(shown.description)}
      disabled={shown.disabled}
      dropText={wordsOf(shown.dropText)}
      error={wordsOf(shown.error)}
      label={shown.label}
      labelHidden={shown.labelHidden}
      multiple={shown.multiple}
      onFilesReject={take}
      onFilesSelect={take}
      size={shown.size}
    />
  );
}

/** The playground of FileUpload. */
function FileUploadPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={["onFilesSelect={addFiles}", "onFilesReject={explain}"]}
      opens={OPENS}
      preview={preview}
      tag="FileUpload"
    />
  );
}

export { FileUploadPlayground };
