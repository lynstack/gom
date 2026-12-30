import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** The face of a clock: a time, or a time limit. */
function ClockIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.25l3.25 2" />
    </IconFrame>
  );
}

export { ClockIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
