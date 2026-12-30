import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** Two arrows, one each way: something sent straight from one device to another. */
function TransferIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M4 8h16m0 0-3.5-3.5M20 8l-3.5 3.5M20 16H4m0 0 3.5-3.5M4 16l3.5 3.5" />
    </IconFrame>
  );
}

export { TransferIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
