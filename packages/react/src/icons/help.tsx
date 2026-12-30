import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A ring with a question mark: an explanation. */
function HelpIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.25 9.5a2.75 2.75 0 1 1 4.3 2.25c-1.05.7-1.55 1.2-1.55 2M12 17v.01" />
    </IconFrame>
  );
}

export { HelpIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
