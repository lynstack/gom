import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** An open eye: show, or view. */
function EyeIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M2.5 12S5.75 5.5 12 5.5s9.5 6.5 9.5 6.5-3.25 6.5-9.5 6.5S2.5 12 2.5 12Z" />
    </IconFrame>
  );
}

export { EyeIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
