import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A screen on its foot: a computer, or the scheme of the system. */
function MonitorIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M5 4h14a2 2 0 0 1 2 2v5.5a5 5 0 0 1-5 5h-8a5 5 0 0 1-5-5v-5.5a2 2 0 0 1 2-2Z" />
      <path d="M12 16.5V20M8 20h8" />
    </IconFrame>
  );
}

export { MonitorIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
