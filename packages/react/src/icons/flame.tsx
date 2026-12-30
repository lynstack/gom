import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A flame: gone once it is read. */
function FlameIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M12.3 3c.4 3.9 5.7 5.7 5.7 11.75a6 6 0 0 1-12 .1c0-2.3.9-4 2.1-5.2.5 1.4 1.35 2.1 2.6 2.1-.75-3.3-.15-6.3 1.6-8.75Z" />
    </IconFrame>
  );
}

export { FlameIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
