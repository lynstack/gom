import type { ReactNode } from "react";

import type { DataAttributes } from "./data-attributes.ts";

/** What the element of a tooltip's box takes: what the app wrote for its own use, and all that Ark UI writes on its part. */
interface TooltipContentProps extends Readonly<Record<string, unknown>> {
  readonly data: DataAttributes | undefined;
}

/**
 * The element of a tooltip's box, given to Ark UI's part as its child.
 * Ark UI lets what its part is given take the place of what it writes
 * itself, so the app's attributes are written here, under Ark UI's: a
 * `data-part` or a `data-state` of the app's never takes the place of
 * the box's own.
 */
function TooltipContent(props: TooltipContentProps): ReactNode {
  const { data, ...written } = props;
  return <div {...data} {...written} />;
}

export { TooltipContent };
