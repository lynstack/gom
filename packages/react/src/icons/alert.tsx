import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A ring with an exclamation mark: something is wrong. */
function AlertIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5M12 16.5v.01" />
    </IconFrame>
  );
}

export { AlertIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
