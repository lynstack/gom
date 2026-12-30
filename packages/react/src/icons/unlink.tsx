import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A chain that has come apart: a link taken away. */
function UnlinkIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="m13.1 6.7 1.1-1.1a4.1 4.1 0 0 1 5.8 5.8l-1.1 1.1M10.9 17.3l-1.1 1.1A4.1 4.1 0 0 1 4 12.6l1.1-1.1M8 3v2.5M3 8h2.5M16 21v-2.5M21 16h-2.5" />
    </IconFrame>
  );
}

export { UnlinkIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
