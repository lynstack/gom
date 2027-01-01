"use client";

import type { ReactNode } from "react";
import { isAt } from "@/chrome/is-at.ts";
import { usePathname } from "next/navigation";

/**
 * What only some pages show, such as the navigation of one part of the
 * site: its children on a page at one of `addresses`, or under one, and
 * nothing on any other.
 */
function OnPages(props: {
  readonly addresses: readonly string[];
  readonly children: ReactNode;
}): ReactNode {
  const pathname = usePathname();
  return props.addresses.some((address: string) => isAt(address, pathname))
    ? props.children
    : undefined;
}

export { OnPages };
