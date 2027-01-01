import type { CaseAddress } from "@/cases/cases-on-disk.ts";
import { CaseFrame } from "@/cases/case-frame.tsx";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Theme } from "@/theme/themes.ts";
import { addressOfCases } from "@/docs/docs.ts";
import { arrowLeftIcon } from "@/chrome/icons.tsx";
import { nameOf } from "@/cases/name-of.ts";

/** The page of the cases of one component: its name, each case in a frame, and the way back to every component. */
function ComponentCases(props: {
  readonly component: string;
  readonly shown: readonly CaseAddress[];
  readonly theme: Theme;
}): ReactNode {
  return (
    <main>
      <Link
        className="-mx-2 inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring pointer-coarse:py-3"
        href={addressOfCases(props.theme)}
      >
        {arrowLeftIcon()}
        Every case
      </Link>
      <h1 className="mt-4 text-4xl/11 font-semibold tracking-tight wrap-break-word">
        {nameOf(props.component)}
      </h1>
      {/* The headings that a case draws stand under this one. */}
      <h2 className="mt-2 mb-8 text-lg/8 text-muted-foreground">
        {props.shown.length} cases
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {props.shown.map((one: CaseAddress) => (
          <CaseFrame key={one.name} shown={one} theme={props.theme} />
        ))}
      </div>
    </main>
  );
}

export { ComponentCases };
