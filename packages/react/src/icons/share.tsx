import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** An arrow that leaves a bowl: send to another app. */
function ShareIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M12 14.5V3m0 0L8 7M12 3l4 4M4 13v2.5A5.5 5.5 0 0 0 9.5 21h5a5.5 5.5 0 0 0 5.5-5.5V13" />
    </IconFrame>
  );
}

export { ShareIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
