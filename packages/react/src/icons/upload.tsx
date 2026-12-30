import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** An arrow that rises from a bowl: send from the device. */
function UploadIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M12 14.5V3m0 0-4 4m4-4 4 4M4 14.5v1A5.5 5.5 0 0 0 9.5 21h5a5.5 5.5 0 0 0 5.5-5.5v-1" />
    </IconFrame>
  );
}

export { UploadIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
