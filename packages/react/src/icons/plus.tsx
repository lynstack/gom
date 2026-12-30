import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A plus: add, or make new. */
function PlusIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M12 5v14M5 12h14" />
    </IconFrame>
  );
}

export { PlusIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
