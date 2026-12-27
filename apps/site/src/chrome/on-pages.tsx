"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * What only some pages show, such as the navigation of one part of the
 * site: its children on a page at one of `addresses`, and nothing on any
 * other.
 */
function OnPages(props: {
  readonly addresses: readonly string[];
  readonly children: ReactNode;
}): ReactNode {
  return props.addresses.includes(usePathname() ?? "")
    ? props.children
    : undefined;
}

export { OnPages };
