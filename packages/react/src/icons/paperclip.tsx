import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A paper clip: attach. */
function PaperclipIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="m20 11-7.9 7.9a4.75 4.75 0 0 1-6.7-6.7l7.9-7.9a3.1 3.1 0 0 1 4.4 4.4l-7.9 7.9a1.5 1.5 0 0 1-2.1-2.1l7-7" />
    </IconFrame>
  );
}

export { PaperclipIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
