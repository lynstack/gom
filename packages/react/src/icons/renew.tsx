import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** Two arrows that follow each other round: renewed each time. */
function RenewIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M3.75 11A8.4 8.4 0 0 1 18 6l2.25 2.25M20.25 3.75v4.5h-4.5M20.25 13A8.4 8.4 0 0 1 6 18l-2.25-2.25M3.75 20.25v-4.5h4.5" />
    </IconFrame>
  );
}

export { RenewIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
