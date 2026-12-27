import type { CaseAddress } from "@/cases/cases-on-disk.ts";
import { Drawn } from "@/cases/drawn.tsx";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Theme } from "@/theme/themes.ts";

/** One case in a frame, over the link to the page that draws it alone. */
function CaseFrame(props: {
  readonly shown: CaseAddress;
  readonly theme: Theme;
}): ReactNode {
  const { component, name } = props.shown;
  return (
    <figure className="flex min-w-0 flex-col gap-3 rounded-2xl border border-border bg-card p-4">
      <div className="flex min-h-12 flex-wrap items-center gap-3">
        <Drawn component={component} name={name} />
      </div>
      <figcaption className="mt-auto text-xs text-muted-foreground">
        <Link
          className="underline underline-offset-2"
          href={`/${props.theme}/cases/${component}/${name}`}
        >
          {component}/{name}
        </Link>
      </figcaption>
    </figure>
  );
}

export { CaseFrame };
