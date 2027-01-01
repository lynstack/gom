import { Drawn } from "@/cases/drawn.tsx";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Theme } from "@/theme/themes.ts";
import { chevronIcon } from "@/chrome/icons.tsx";

/** The case, drawn live on a ground of dots, under the link to the page that draws it alone. */
function preview(address: string, theme: Theme): ReactNode {
  const [component = "", name = ""] = address.split("/");
  return (
    <div className="relative flex min-h-44 flex-wrap items-center justify-center gap-3 bg-card bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] bg-size-[16px_16px] px-5 py-12">
      <Drawn component={component} name={name} />
      <Link
        className="absolute end-3 top-2.5 rounded-sm font-mono text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        href={`/${theme}/cases/${address}`}
      >
        {address}
      </Link>
    </div>
  );
}

/** What opens the code of an example. */
function opener(): ReactNode {
  return (
    <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-2.5 text-sm font-medium text-muted-foreground select-none hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring pointer-coarse:py-3.5 [&::-webkit-details-marker]:hidden">
      {chevronIcon()}
      Code
    </summary>
  );
}

/**
 * An example of a page of the docs: a case, drawn live, over the code
 * that draws it, which the page holds and the docs checker keeps equal to
 * the case's own file. The code is one press away, so that a page reads
 * as its examples.
 */
function Example(props: {
  readonly children?: ReactNode;
  readonly name: string;
  readonly theme: Theme;
}): ReactNode {
  return (
    <figure className="mt-6 overflow-hidden rounded-2xl border border-border">
      {preview(props.name, props.theme)}
      <details className="group border-t border-border bg-card">
        {opener()}
        <div className="border-t border-border [&_pre]:rounded-none [&_pre]:border-0 [&>div]:mt-0">
          {props.children}
        </div>
      </details>
    </figure>
  );
}

export { Example };
