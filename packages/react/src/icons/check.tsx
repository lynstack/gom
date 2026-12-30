import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A check mark: done, or chosen. */
function CheckIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="m5 12.75 4.5 4.5L19 7" />
    </IconFrame>
  );
}

export { CheckIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
