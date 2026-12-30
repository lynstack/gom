import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A closed lock: private, or encrypted. */
function LockIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M6 10.5h12a2 2 0 0 1 2 2v3.5a5 5 0 0 1-5 5h-6a5 5 0 0 1-5-5v-3.5a2 2 0 0 1 2-2Z" />
      <path d="M8 10.5V7a4 4 0 0 1 8 0v3.5M12 14.75v2" />
    </IconFrame>
  );
}

export { LockIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
