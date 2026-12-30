"use client";

import { checkIcon, copyIcon } from "@/chrome/icons.tsx";
import type { ReactNode } from "react";
import { useCopy } from "@/code/use-copy.ts";

/** What the tile of an icon takes. */
interface IconTileProps {
  /** The icon, drawn. */
  readonly children: ReactNode;
  /** The name of its component: `CopyIcon`. */
  readonly component: string;
  /** What it stands for: `Close, or take away.` */
  readonly means: string;
  /** The name of its module: `copy`. */
  readonly name: string;
}

/** The line that imports the icon `name`. */
function importOf(component: string, name: string): string {
  return `import { ${component} } from "@lynstack/gom-react/icons/${name}";`;
}

/**
 * One icon beside its name and what it stands for: a button that copies
 * the line that imports it, and says so for a moment, to the eye and to
 * a screen reader.
 */
function IconTile(props: IconTileProps): ReactNode {
  const { children, component, means, name } = props;
  const { copied, copy } = useCopy(`Copied the import of ${component}`);
  return (
    <button
      className="group/icon relative flex size-full flex-col items-start gap-2 rounded-xl border border-border bg-card p-3 text-start sm:flex-row sm:items-center sm:gap-3.5 sm:ps-4 sm:pe-9 transition-colors hover:border-input focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      onClick={() => {
        copy(importOf(component, name));
      }}
      type="button"
    >
      {children}
      <span className="min-w-0">
        <span className="sr-only">Copy the import of </span>
        <span
          className="block text-sm font-medium wrap-break-word"
          data-name=""
        >
          {name}
        </span>
        <span className="block text-xs/4.5 text-muted-foreground">{means}</span>
      </span>
      <span
        className="absolute end-3 top-3 text-muted-foreground opacity-0 group-hover/icon:opacity-100 group-focus-visible/icon:opacity-100 data-copied:text-primary data-copied:opacity-100 pointer-coarse:opacity-100"
        data-copied={copied ? "" : undefined}
      >
        {copied ? checkIcon() : copyIcon()}
      </span>
    </button>
  );
}

export { IconTile };
