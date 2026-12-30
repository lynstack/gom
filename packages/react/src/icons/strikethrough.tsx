import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A letter S struck through: text struck through. */
function StrikethroughIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M4 12h16M16.25 8c-.35-2.1-1.95-3.25-4.25-3.25-2.4 0-4.2 1.25-4.2 3.3 0 .3 0 .5.1.7M7.5 15.75c.3 2.2 2.05 3.5 4.5 3.5 2.6 0 4.4-1.3 4.4-3.5" />
    </IconFrame>
  );
}

export { StrikethroughIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
