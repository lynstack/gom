"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { isAt } from "@/chrome/is-at.ts";
import { usePathname } from "next/navigation";

/** A link of the header to a part of the site, which says when a person is in that part. */
function HeaderLink(props: {
  readonly children: ReactNode;
  readonly href: string;
  /** Every address of the part. */
  readonly within: readonly string[];
}): ReactNode {
  const pathname = usePathname();
  const within = props.within.some((address: string) =>
    isAt(address, pathname),
  );
  return (
    <Link
      aria-current={within ? "true" : undefined}
      className="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-[current]:text-foreground"
      href={props.href}
    >
      {props.children}
    </Link>
  );
}

export { HeaderLink };
