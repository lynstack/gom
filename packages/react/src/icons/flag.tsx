import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A flag on its pole: report. */
function FlagIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M5 21V4.5c2.4-1.2 4.7-1.15 7-.1 2.3 1 4.6 1.1 7 0v9.1c-2.4 1.1-4.7 1-7 0-2.3-1.05-4.6-1.1-7 .1" />
    </IconFrame>
  );
}

export { FlagIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
