import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** Two sliders: settings. */
function SlidersIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <circle cx="14.5" cy="7.5" r="2.75" />
      <circle cx="9.5" cy="16.5" r="2.75" />
      <path d="M4 7.5h7.75M17.25 7.5H20M4 16.5h2.75M12.25 16.5H20" />
    </IconFrame>
  );
}

export { SlidersIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
