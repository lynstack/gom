import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A sheet with a folded corner and two lines: a file, or a document. */
function FileIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M13 3H7a2 2 0 0 0-2 2v11a5 5 0 0 0 5 5h4a5 5 0 0 0 5-5V9L13 3Z" />
      <path d="M13 3v4a2 2 0 0 0 2 2h4M9 13h6M10 16.75h4" />
    </IconFrame>
  );
}

export { FileIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
