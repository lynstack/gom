import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** Lines with an arrowhead that points away: move out a level. */
function OutdentIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M20 5.5h-9M20 12h-9M20 18.5h-9M7.5 8.5 4 12l3.5 3.5" />
    </IconFrame>
  );
}

export { OutdentIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
