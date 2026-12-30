"use client";

import { useEffect, useRef, useState } from "react";
import type { FilePickProps } from "./file-pick.ts";
import type { RefObject } from "react";
import type { RejectedFile } from "@lynstack/gom-core/file-drop";
import { takeDroppedFiles } from "@lynstack/gom-core/file-drop";

/**
 * Takes the files dropped on `area` while it is in the page, and says
 * whether files are dragged over it. A new callback of the app is taken
 * up without listening again, which would lose a drag under way.
 */
function useFileDrop(
  area: RefObject<HTMLElement | null>,
  options: FilePickProps,
): boolean {
  const [dragging, setDragging] = useState(false);
  const { accept, maxSize, multiple } = options;
  const latest = useRef(options);

  useEffect(() => {
    latest.current = options;
  });
  useEffect(
    () =>
      area.current === null
        ? undefined
        : takeDroppedFiles(area.current, {
            accept,
            maxSize,
            multiple,
            onDraggingChange: setDragging,
            onFilesReject: (files: readonly RejectedFile[]) => {
              latest.current.onFilesReject(files);
            },
            onFilesSelect: (files: readonly Readonly<File>[]) => {
              latest.current.onFilesSelect(files);
            },
          }),
    [accept, area, maxSize, multiple],
  );

  return dragging;
}

export { useFileDrop };
