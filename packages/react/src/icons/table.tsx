import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A grid under its header: a table. */
function TableIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M5.5 4h13a2 2 0 0 1 2 2v9a5 5 0 0 1-5 5h-7a5 5 0 0 1-5-5v-9a2 2 0 0 1 2-2Z" />
      <path d="M3.5 9.5h17M3.5 14.75h17M12 9.5V20" />
    </IconFrame>
  );
}

export { TableIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
