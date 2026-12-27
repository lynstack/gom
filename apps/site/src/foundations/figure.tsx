import type { ReactNode } from "react";

/**
 * A picture of a page of the foundations: what a page states in words
 * and in a table, drawn on the ground of an example, over what it
 * shows, in a sentence. A page reads whole without it, as on GitHub,
 * where a tag draws nothing.
 */
function Figure(props: {
  /** What the picture shows, under it. */
  readonly caption: string;
  readonly children: ReactNode;
  /** How the picture lays out what it holds. */
  readonly className?: string;
  /** The name of the picture, which a test finds it by. */
  readonly name: string;
}): ReactNode {
  return (
    <figure
      className="mt-6 overflow-hidden rounded-2xl border border-border bg-card"
      data-figure={props.name}
    >
      <div
        className={`bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] bg-size-[16px_16px] p-5 sm:p-6 ${props.className ?? ""}`}
      >
        {props.children}
      </div>
      <figcaption className="border-t border-border px-5 py-3 text-[0.8125rem]/5 text-muted-foreground">
        {props.caption}
      </figcaption>
    </figure>
  );
}

export { Figure };
