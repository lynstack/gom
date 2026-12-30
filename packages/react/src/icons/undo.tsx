import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** An arrow that turns back: undo the last change. */
function UndoIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M8 4.5l-4 4 4 4M4 8.5h10.25a5.5 5.5 0 0 1 0 11H11" />
    </IconFrame>
  );
}

export { UndoIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
