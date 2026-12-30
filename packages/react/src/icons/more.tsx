import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** Three dots in a row: more to do. */
function MoreIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M5 12h.01M12 12h.01M19 12h.01" strokeWidth="2.75" />
    </IconFrame>
  );
}

export { MoreIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
