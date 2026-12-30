import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** Two lines, each after its number: a numbered list. */
function ListOrderedIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M11 6.5h9M11 17.5h9M4 5l2-1v6M3.9 15.3a1.7 1.7 0 0 1 3.3.5c0 1.5-3.3 2.2-3.3 4.2h3.5" />
    </IconFrame>
  );
}

export { ListOrderedIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
