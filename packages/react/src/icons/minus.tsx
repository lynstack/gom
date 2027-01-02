import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A minus: take one away, or make less. */
function MinusIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M5 12h14" />
    </IconFrame>
  );
}

export { MinusIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
