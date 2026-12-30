import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** An arrowhead to the right: more opens beside it, or on the next page. */
function ChevronRightIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="m9.5 6.5 5.5 5.5-5.5 5.5" />
    </IconFrame>
  );
}

export { ChevronRightIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
