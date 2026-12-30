import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** An arrowhead down: more opens under it. */
function ChevronDownIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="m6.5 9.5 5.5 5.5 5.5-5.5" />
    </IconFrame>
  );
}

export { ChevronDownIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
