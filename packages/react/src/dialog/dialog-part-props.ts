import type { ReactNode, Ref } from "react";

import type { DataAttributes } from "#src/shared/data-attributes.ts";

/** The props of a part of a Dialog: `DialogBody` and `DialogFooter`. */
interface DialogPartProps extends DataAttributes {
  /** The content of the part: your own. */
  readonly children: ReactNode;
  /** Classes for layout only. */
  readonly className?: string | undefined;
  /** The `id` of the part's element. When omitted, it has none. */
  readonly id?: string | undefined;
  /** A ref to the part's element, a `<div>`. */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

export type { DialogPartProps };
