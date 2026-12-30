import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** An eye struck through: hide. */
function EyeOffIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="m3.5 3.5 17 17M10.3 5.65A9.6 9.6 0 0 1 12 5.5c6.25 0 9.5 6.5 9.5 6.5a16.5 16.5 0 0 1-2.9 3.7M6.6 7.2C3.9 9 2.5 12 2.5 12s3.25 6.5 9.5 6.5a9 9 0 0 0 4.5-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </IconFrame>
  );
}

export { EyeOffIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
