import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** An arrow that turns forward: make the change again. */
function RedoIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="m16 4.5 4 4-4 4M20 8.5H9.75a5.5 5.5 0 0 0 0 11H13" />
    </IconFrame>
  );
}

export { RedoIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
