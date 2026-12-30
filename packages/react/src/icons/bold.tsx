import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A letter B: bold text. */
function BoldIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M7 4.5h6a3.75 3.75 0 0 1 0 7.5H7Z" />
      <path d="M7 12h6.75a3.75 3.75 0 0 1 0 7.5H7Z" />
    </IconFrame>
  );
}

export { BoldIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
