"use client";

import type { ReactNode } from "react";

import { RowPlace } from "./row-place.tsx";
import { RowTooltip } from "./row-tooltip.tsx";
import type { RowTooltipProps } from "./row-tooltip.tsx";

/** A row that is one element, in its place, with its tooltip. */
function RowFrame(props: RowTooltipProps): ReactNode {
  return (
    <RowPlace>
      <RowTooltip count={props.count} id={props.id} name={props.name}>
        {props.children}
      </RowTooltip>
    </RowPlace>
  );
}

export { RowFrame };
