import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A sun: the light scheme. */
function SunIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.75v1.5M12 19.75v1.5M2.75 12h1.5M19.75 12h1.5M5.45 5.45l1.1 1.1M17.45 17.45l1.1 1.1M5.45 18.55l1.1-1.1M17.45 6.55l1.1-1.1" />
    </IconFrame>
  );
}

export { SunIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
