import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** Two sheets, one over the other: copy. */
function CopyIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M11 9h7.5a2 2 0 0 1 2 2v5a4.5 4.5 0 0 1-4.5 4.5h-2.5a4.5 4.5 0 0 1-4.5-4.5v-5a2 2 0 0 1 2-2Z" />
      <path d="M5.5 15.5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2" />
    </IconFrame>
  );
}

export { CopyIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
