import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A magnifying glass: search. */
function SearchIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <circle cx="11" cy="11" r="7.5" />
      <path d="m16.5 16.5 4.25 4.25" />
    </IconFrame>
  );
}

export { SearchIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
