import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A ring with an i: more to know. */
function InfoIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11.5v5M12 7.5v.01" />
    </IconFrame>
  );
}

export { InfoIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
