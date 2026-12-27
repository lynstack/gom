import type { Fact, Source } from "@/docs/component-facts.ts";
import type { ReactElement, ReactNode } from "react";
import { factsOf } from "@/docs/component-facts.ts";
import { outIcon } from "@/chrome/icons.tsx";

/** One fact of a component: what it is, quieter, then the answer. */
function factOf(fact: Fact): ReactElement {
  return (
    <div className="flex gap-1.5" key={fact.name}>
      <dt className="text-muted-foreground">{fact.name}</dt>
      <dd className="font-medium">{fact.says}</dd>
    </div>
  );
}

/** A link to a file of the repository, which opens outside the site. */
function linkTo(source: Source): ReactElement {
  return (
    <a
      className="inline-flex items-center gap-1 rounded-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      href={source.href}
      key={source.name}
    >
      {source.name}
      {outIcon()}
    </a>
  );
}

/**
 * What stands under the lead of a component's page: the line that
 * imports it, which the page holds as code, then what it is built on and
 * how it is written, and the files that a reader may want next.
 */
function ImportStrip(props: {
  readonly children?: ReactNode;
  readonly of: string;
}): ReactNode {
  const { facts, sources } = factsOf(props.of);
  return (
    <div className="mt-6 [&>div:first-child]:mt-0">
      {props.children}
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.8125rem]/5">
        <dl className="flex flex-wrap gap-x-5 gap-y-1">
          {facts.map((fact: Fact) => factOf(fact))}
        </dl>
        <p className="flex gap-4 sm:ms-auto">
          {sources.map((source: Source) => linkTo(source))}
        </p>
      </div>
    </div>
  );
}

export { ImportStrip };
