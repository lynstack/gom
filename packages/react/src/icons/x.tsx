import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A cross: close, or take away. */
function XIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="m6.5 6.5 11 11m0-11-11 11" />
    </IconFrame>
  );
}

export { XIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
