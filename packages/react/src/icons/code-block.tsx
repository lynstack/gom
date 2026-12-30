import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** Two angle brackets in a box: a block of code. */
function CodeBlockIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M5.5 4h13a2 2 0 0 1 2 2v9a5 5 0 0 1-5 5h-7a5 5 0 0 1-5-5v-9a2 2 0 0 1 2-2Z" />
      <path d="M10 9l-3 3 3 3M14 9l3 3-3 3" />
    </IconFrame>
  );
}

export { CodeBlockIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
