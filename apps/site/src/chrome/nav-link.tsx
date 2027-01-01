"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { isAt } from "@/chrome/is-at.ts";
import { usePathname } from "next/navigation";

/** A link of the site's navigation, which says when it is the page a person is on, or the one it stands under. */
function NavLink(props: {
  readonly children: ReactNode;
  readonly href: string;
}): ReactNode {
  const pathname = usePathname();
  const under = isAt(props.href, pathname) ? "true" : undefined;
  return (
    <Link
      aria-current={pathname === props.href ? "page" : under}
      className="-ms-px block truncate border-s border-transparent py-1.5 ps-4 text-sm text-muted-foreground hover:border-input hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-[current]:border-primary aria-[current]:font-medium aria-[current]:text-foreground pointer-coarse:py-3"
      href={props.href}
    >
      {props.children}
    </Link>
  );
}

export { NavLink };
