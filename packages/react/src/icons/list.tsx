import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** Three lines, each after a dot: a list. */
function ListIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M9 6h11M9 12h11M9 18h11" />
      <path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01" strokeWidth="2.75" />
    </IconFrame>
  );
}

export { ListIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
