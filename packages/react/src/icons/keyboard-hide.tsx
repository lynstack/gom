import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A keyboard over an arrowhead down: put the touch keyboard away. */
function KeyboardHideIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M5 3.5h14a2 2 0 0 1 2 2v5.5a4 4 0 0 1-4 4h-10a4 4 0 0 1-4-4v-5.5a2 2 0 0 1 2-2Z" />
      <path d="M8 11h8M9 18.5l3 3 3-3" />
      <path d="M6.75 7.25h.01M10.25 7.25h.01M13.75 7.25h.01M17.25 7.25h.01" />
    </IconFrame>
  );
}

export { KeyboardHideIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
