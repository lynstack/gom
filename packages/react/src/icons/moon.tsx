import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A crescent: the dark scheme. */
function MoonIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M20.5 14A8.75 8.75 0 1 1 10 3.5 7 7 0 0 0 20.5 14Z" />
    </IconFrame>
  );
}

export { MoonIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
