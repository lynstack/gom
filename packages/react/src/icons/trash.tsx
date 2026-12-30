import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A jar with a lid: delete. */
function TrashIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M4 7h16M9.5 7V5.5a2.5 2.5 0 0 1 5 0V7M5.5 7l.8 8.9a5.6 5.6 0 0 0 5.6 5.1h.2a5.6 5.6 0 0 0 5.6-5.1l.8-8.9M10.25 11v4.75M13.75 11v4.75" />
    </IconFrame>
  );
}

export { TrashIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
