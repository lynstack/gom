"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { RejectedFile } from "@lynstack/gom-react/file-drop";
import { takeDroppedFiles } from "@lynstack/gom-react/file-drop";

/** A note that takes files dropped anywhere on it. For the whole page, take `document.body` as the element. */
function FileUploadDropAnywhere(): ReactNode {
  const note = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState("Drop images anywhere on this note.");

  useEffect(
    () =>
      note.current === null
        ? undefined
        : takeDroppedFiles(note.current, {
            accept: "image/*",
            multiple: true,
            onDraggingChange: setDragging,
            onFilesReject: (files: readonly RejectedFile[]) => {
              setStatus(`Not an image: ${files[0]?.file.name}`);
            },
            onFilesSelect: (files: readonly Readonly<File>[]) => {
              setStatus(`Images added: ${files.length}`);
            },
          }),
    [],
  );

  return (
    <div
      className="w-full max-w-md rounded-2xl border border-border bg-card p-6 text-sm text-card-foreground"
      ref={note}
    >
      <output className="wrap-anywhere">
        {dragging ? "Let go to add the images." : status}
      </output>
    </div>
  );
}

export { FileUploadDropAnywhere };
