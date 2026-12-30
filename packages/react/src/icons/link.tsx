import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** Two links of a chain: a link, or its address. */
function LinkIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M9.9 14.1a4.2 4.2 0 0 0 6 0l3.3-3.3a4.2 4.2 0 0 0-6-6L12 6M14.1 9.9a4.2 4.2 0 0 0-6 0l-3.3 3.3a4.2 4.2 0 0 0 6 6L12 18" />
    </IconFrame>
  );
}

export { LinkIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
