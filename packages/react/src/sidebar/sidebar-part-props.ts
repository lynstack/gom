import type { ReactNode, Ref } from "react";

import type { DataAttributes } from "#src/shared/data-attributes.ts";

/** The props of a part of a Sidebar that only holds others: `SidebarBody` and `SidebarFooter`. */
interface SidebarPartProps extends DataAttributes {
  /** The content of the part. */
  readonly children: ReactNode;
  /** Classes for layout only. */
  readonly className?: string | undefined;
  /** The `id` of the part's element. When omitted, it has none. */
  readonly id?: string | undefined;
  /** A ref to the part's element, a `<div>`. */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

export type { SidebarPartProps };
