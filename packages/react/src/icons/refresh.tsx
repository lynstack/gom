import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** One arrow round: load again. */
function RefreshIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3L20 9.25M20 4.75v4.5h-4.5" />
    </IconFrame>
  );
}

export { RefreshIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
