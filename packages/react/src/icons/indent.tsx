import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** Lines with an arrowhead that points at them: move in a level. */
function IndentIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M20 5.5h-9M20 12h-9M20 18.5h-9M4 8.5 7.5 12 4 15.5" />
    </IconFrame>
  );
}

export { IndentIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
